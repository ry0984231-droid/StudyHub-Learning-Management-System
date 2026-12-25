import { useEffect, useRef } from "react";

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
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

    useEffect(() => {
        credentialHandler.current = onCredential;
        errorHandler.current = onError;
    }, [onCredential, onError]);

    useEffect(() => {
        console.log("Google Client ID configured:", Boolean(CLIENT_ID));

        if (!CLIENT_ID || !buttonRef.current) return undefined;

        let active = true;
        loadGoogleIdentity()
            .then(() => {
                if (!active || !buttonRef.current) return;

                window.google.accounts.id.initialize({
                    client_id: CLIENT_ID,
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
    }, []);
    if (!CLIENT_ID) {
        console.error("Google Client ID is missing!");
        return (
            <p className="text-red-500 text-sm">
                Google Sign-In configuration missing.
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
