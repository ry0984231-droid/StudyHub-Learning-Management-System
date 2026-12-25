import React, { useState } from "react";
import {
    GraduationCap,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { GoogleSignInButton } from "../components/GoogleSignInButton.jsx";

export const RegisterPage = ({ setCurrentView, returnTo }) => {
    const { register, loginWithGoogle } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("student");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async e => {
        e.preventDefault();
        setError("");
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        if (!trimmedName || !trimmedEmail || !password)
            return setError("Please fill all fields.");
        if (trimmedName.length < 2)
            return setError("Please enter a valid name.");
        if (password.length < 8)
            return setError("Password must contain at least 8 characters.");
        try {
            setLoading(true);
            const res = await register(
                trimmedName,
                trimmedEmail,
                password,
                role
            );
            if (res.success) {
                const userRole = res.user?.role;
                const canOpenRequestedView =
                    returnTo &&
                    (!returnTo.view.startsWith("admin-") || userRole === "admin") &&
                    (!returnTo.view.startsWith("instructor-") ||
                        ["instructor", "admin"].includes(userRole));
                if (canOpenRequestedView) {
                    setCurrentView(returnTo.view, returnTo.params);
                } else {
                    setCurrentView(
                        userRole === "admin"
                            ? "admin-dashboard"
                            : userRole === "instructor"
                                ? "instructor-dashboard"
                                : "student-dashboard"
                    );
                }
            } else {
                setError(res.message || "Registration failed.");
            }
        } catch (err) {
            setError(
                err?.message || "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleCredential = async credential => {
        if (loading) return;
        try {
            setLoading(true);
            setError("");
            const res = await loginWithGoogle(credential);
            if (!res.success) {
                setError(res.message || "Google sign-up failed.");
                return;
            }

            const userRole = res.user?.role;
            const canOpenRequestedView =
                returnTo &&
                (!returnTo.view.startsWith("admin-") || userRole === "admin") &&
                (!returnTo.view.startsWith("instructor-") ||
                    ["instructor", "admin"].includes(userRole));

            if (canOpenRequestedView) {
                setCurrentView(returnTo.view, returnTo.params);
            } else {
                setCurrentView(
                    userRole === "admin"
                        ? "admin-dashboard"
                        : userRole === "instructor"
                            ? "instructor-dashboard"
                            : "student-dashboard"
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-4 py-8 sm:py-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(219,234,254,0.8),_transparent_42%),radial-gradient(ellipse_at_bottom_right,_rgba(243,232,255,0.7),_transparent_38%)]" />
            <div className="relative z-10 w-full max-w-md">
                <header className="mb-7 text-center">
                    <div className="mx-auto flex w-fit items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
                            <GraduationCap className="h-7 w-7" />
                        </div>
                        <div className="text-left">
                            <h1 className="text-2xl font-bold leading-tight text-slate-900">StudyHub</h1>
                            <p className="text-xs text-slate-500">Learning Management System</p>
                        </div>
                    </div>
                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">Create Account</h2>
                    <p className="mt-2 text-base text-slate-500">Fill in your details to get started</p>
                </header>

                <section className="rounded-3xl border border-slate-200 bg-white/95 p-7 shadow-[0_18px_45px_-24px_rgba(15,23,42,0.35)] sm:p-8">
                    {error && (
                        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="sr-only">Full Name</label>
                            <div className="flex h-[50px] items-center gap-3 rounded-2xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                                <User className="h-5 w-5 shrink-0 text-slate-500" />
                                <input type="text" required placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="h-full w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400" />
                            </div>
                        </div>
                        <div>
                            <label className="sr-only">Email Address</label>
                            <div className="flex h-[50px] items-center gap-3 rounded-2xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                                <Mail className="h-5 w-5 shrink-0 text-slate-500" />
                                <input type="email" required placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} className="h-full w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400" />
                            </div>
                        </div>
                        <div>
                            <label className="sr-only">Password</label>
                            <div className="flex h-[50px] items-center gap-3 rounded-2xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                                <Lock className="h-5 w-5 shrink-0 text-slate-500" />
                                <input type={showPassword ? "text" : "password"} required minLength={8} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="h-full w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="shrink-0 text-slate-500 hover:text-blue-600">
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-500 font-semibold text-white shadow-sm transition hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60">
                            {loading ? "Creating Account..." : "Create Account"}
                            {!loading && <ArrowRight className="h-5 w-5" />}
                        </button>
                    </form>

                    <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
                        <span className="h-px flex-1 bg-slate-200" />
                        <span>OR CONTINUE WITH</span>
                        <span className="h-px flex-1 bg-slate-200" />
                    </div>
                    <GoogleSignInButton onCredential={handleGoogleCredential} onError={setError} disabled={loading} />
                    <p className="mt-6 text-center text-sm text-slate-500">
                        Already have an account?{" "}
                        <button type="button" onClick={() => setCurrentView("login", returnTo ? { returnTo } : {})} className="font-medium text-blue-500 hover:text-blue-700 hover:underline">Sign In</button>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default RegisterPage;
