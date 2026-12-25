import React, { useState } from "react";
import { GraduationCap, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { GoogleSignInButton } from "../components/GoogleSignInButton.jsx";

export const LoginPage = ({ setCurrentView, returnTo }) => {
    const { login, loginWithGoogle } = useAuth();
    const [form, setForm] = useState({ email: "", password: "" });
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const change = e =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const redirect = (role) => {
        const canOpenRequestedView =
            returnTo &&
            (!returnTo.view.startsWith("admin-") || role === "admin") &&
            (!returnTo.view.startsWith("instructor-") ||
                ["instructor", "admin"].includes(role));

        if (canOpenRequestedView) {
            setCurrentView(returnTo.view, returnTo.params);
            return;
        }

        setCurrentView(
            role === "admin"
                ? "admin-dashboard"
                : role === "instructor"
                    ? "instructor-dashboard"
                    : "student-dashboard"
        );
    };

    const submit = async e => {
        e.preventDefault();

        if (!form.email || !form.password)
            return setError("Please enter email and password.");

        try {
            setLoading(true);
            setError("");

            const res = await login(form.email, form.password);

            if (res.success) redirect(res.user.role);
            else setError(res.message || "Invalid email or password.");
        } catch (err) {
            setError(err.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const submitGoogleCredential = async credential => {
        if (loading) return;

        try {
            setLoading(true);
            setError("");
            const res = await loginWithGoogle(credential);
            if (res.success) redirect(res.user.role);
            else setError(res.message || "Google sign-in failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-4 py-8 sm:py-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(219,234,254,0.8),_transparent_42%),radial-gradient(ellipse_at_bottom_right,_rgba(243,232,255,0.7),_transparent_38%)]" />
            <div className="relative z-10 w-full max-w-md">
                <header className="mb-8 text-center">
                    <div className="mx-auto flex w-fit items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
                            <GraduationCap className="h-7 w-7" />
                        </div>
                        <div className="text-left">
                            <h1 className="text-2xl font-bold leading-tight text-slate-900">StudyHub</h1>
                            <p className="text-xs text-slate-500">Learning Management System</p>
                        </div>
                    </div>
                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">Welcome Back</h2>
                    <p className="mt-2 text-base text-slate-500">Sign in to continue learning</p>
                </header>

                <div className="rounded-3xl border border-slate-200 bg-white/95 p-7 shadow-[0_18px_45px_-24px_rgba(15,23,42,0.35)] sm:p-8">

                    {error && (
                        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                <input
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={change}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    className="h-[50px] w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="mb-2">
                                <label className="text-sm font-medium text-slate-700">
                                    Password
                                </label>
                            </div>

                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                                <input
                                    name="password"
                                    type={show ? "text" : "password"}
                                    value={form.password}
                                    onChange={change}
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    className="h-[50px] w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-12 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShow(!show)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                                >
                                    {show ? (
                                        <EyeOff className="h-5 w-5" />
                                    ) : (
                                        <Eye className="h-5 w-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="flex justify-end pt-0.5">
                            <button
                                type="button"
                                onClick={() =>
                                    setCurrentView(
                                        "forgot-password",
                                        returnTo ? { returnTo } : {}
                                    )
                                }
                                className="text-sm font-medium text-blue-500 hover:text-blue-700 hover:underline"
                            >
                                Forgot password?
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-500 font-semibold text-white shadow-sm transition hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                            {!loading && <ArrowRight className="h-5 w-5" />}
                        </button>
                    </form>

                    <div className="mt-6">
                        <div className="mb-4 flex items-center gap-3 text-xs text-slate-400">
                            <span className="h-px flex-1 bg-slate-200" />
                            <span>Or continue with</span>
                            <span className="h-px flex-1 bg-slate-200" />
                        </div>
                        <GoogleSignInButton
                            onCredential={submitGoogleCredential}
                            onError={setError}
                            disabled={loading}
                        />
                    </div>

                    {/* Register */}
                    <p className="mt-6 text-center text-sm text-slate-500">
                        Don't have an account?{" "}
                        <button
                            type="button"
                            onClick={() =>
                                setCurrentView(
                                    "register",
                                    returnTo ? { returnTo } : {}
                                )
                            }
                            className="font-medium text-blue-500 hover:text-blue-700 hover:underline"
                        >
                            Create one
                        </button>
                    </p>
                </div>

                <p className="mt-6 text-center text-xs text-slate-400">
                    © 2026 StudyHub. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
