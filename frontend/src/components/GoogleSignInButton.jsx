import { useEffect, useRef, useState } from "react";
import { api } from "../services/api.js";

const ENV_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCRIPT_ID = "google-identity-services";

const loadGoogleIdentity = () => new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) {
        resolve();
        return;
    }

    let script = document.getElementById(SCRIPT_ID);
    let appendScript = false;
    if (!script) {
        script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = "https://accounts.google.com/gsi/client";
        script.async = true;
        script.defer = true;
        appendScript = true;
    }
    const onLoad = () => {
        if (window.google?.accounts?.id) resolve();
        else reject(new Error("Google sign-in could not be loaded."));
    };
    const onError = () => reject(new Error("Google sign-in could not be loaded."));

    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });

    if (window.google?.accounts?.id) onLoad();
    else if (appendScript) document.head.appendChild(script);
});

export const GoogleSignInButton = ({ onCredential, onError, disabled = false }) => {
    const buttonRef = useRef(null);
    const credentialHandler = useRef(onCredential);
    const errorHandler = useRef(onError);
    const [clientId, setClientId] = useState(ENV_CLIENT_ID || "");
    const [configLoaded, setConfigLoaded] = useState(Boolean(ENV_CLIENT_ID));

    useEffect(() => {
        if (ENV_CLIENT_ID) return;
        let active = true;
        api.getGoogleConfig()
            .then(({ clientId: serverClientId }) => {
                if (active) setClientId(serverClientId || "");
            })
            .catch(() => {
                if (active) setClientId("");
            })
            .finally(() => {
                if (active) setConfigLoaded(true);
            });
        return () => { active = false; };
    }, []);

    useEffect(() => {
        credentialHandler.current = onCredential;
        errorHandler.current = onError;
    }, [onCredential, onError]);

    useEffect(() => {
        if (!clientId || !buttonRef.current) return undefined;

        let active = true;
        loadGoogleIdentity()
            .then(() => {
                if (!active || !buttonRef.current) return;

                window.google.accounts.id.initialize({
                    client_id: clientId,
                    callback: response => {
                        if (active && response.credential)
                            credentialHandler.current?.(response.credential);
                    },
                });

                window.google.accounts.id.renderButton(buttonRef.current, {
                    theme: "outline",
                    size: "large",
                    text: "continue_with",
                    shape: "rectangular",
                    width: Math.min(buttonRef.current.clientWidth || 320, 400),
                    logo_alignment: "left",
                });
            })
            .catch(error => {
                if (active) errorHandler.current?.(error.message);
            });

        return () => {
            active = false;
            if (buttonRef.current) buttonRef.current.replaceChildren();
        };
    }, [clientId]);
    if (!clientId) {
        return (
            <p className="text-red-500 text-sm">
                {configLoaded
                    ? "Google Sign-In is not configured. Set GOOGLE_CLIENT_ID on the backend."
                    : "Loading Google Sign-In…"}
            </p>
        );
    }
    return (
        <div
            ref={buttonRef}
            aria-disabled={disabled}
            className={`flex min-h-10 justify-center ${disabled ? "pointer-events-none opacity-60" : ""}`}
        />
    );
};
