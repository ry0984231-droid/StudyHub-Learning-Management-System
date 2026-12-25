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
    BookOpen,
    PlayCircle,
    Award,
    Users,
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
        <div className="relative min-h-screen overflow-hidden bg-white px-4 py-6 sm:px-8 lg:px-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(219,234,254,0.7),_transparent_36%),radial-gradient(ellipse_at_bottom_left,_rgba(239,246,255,0.95),_transparent_38%)]" />
            <div className="relative mx-auto grid min-h-[calc(100vh-3rem)] w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
                <section className="hidden py-8 lg:block">
                    <div className="mb-14 flex items-center gap-3 text-slate-950">
                        <GraduationCap className="h-12 w-12 text-blue-600" strokeWidth={2.4} />
                        <div className="text-4xl font-extrabold tracking-tight">Study<span className="text-blue-600">Hub</span></div>
                    </div>
                    <h1 className="max-w-xl text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-950 xl:text-6xl">
                        Join StudyHub<br />
                        Start <span className="text-blue-600">Learning</span> Today
                    </h1>
                    <p className="mt-7 max-w-lg text-xl leading-relaxed text-slate-600">
                        Create your account and unlock access to premium courses.
                    </p>
                    <div className="relative mx-auto mt-8 flex h-72 max-w-xl items-center justify-center">
                        <div className="absolute h-56 w-4/5 rounded-[48%] bg-blue-50" />
                        <div className="absolute left-7 top-14 h-9 w-9 rounded-full bg-blue-200" />
                        <div className="absolute right-12 top-8 rounded-2xl bg-white p-4 text-blue-600 shadow-lg shadow-blue-100">
                            <GraduationCap className="h-12 w-12" />
                        </div>
                        <div className="absolute bottom-9 left-12 rounded-2xl bg-blue-600 p-4 text-white shadow-lg shadow-blue-200">
                            <BookOpen className="h-10 w-10" />
                        </div>
                        <div className="relative flex h-48 w-48 flex-col items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-200 ring-8 ring-white/70">
                            <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-200">
                                <User className="h-14 w-14" strokeWidth={1.6} />
                            </div>
                            <div className="h-3 w-28 rounded-full bg-blue-500" />
                            <div className="mt-2 h-2 w-20 rounded-full bg-blue-300" />
                        </div>
                        <div className="absolute bottom-10 right-10 rounded-2xl bg-white p-4 text-blue-600 shadow-lg shadow-blue-100">
                            <PlayCircle className="h-9 w-9" />
                        </div>
                    </div>
                    <div className="mt-8 grid grid-cols-3 divide-x divide-slate-200 text-center">
                        <div className="px-2 text-sm font-medium text-slate-700">
                            <PlayCircle className="mx-auto mb-2 h-8 w-8 text-blue-600" />
                            Expert<br />Courses
                        </div>
                        <div className="px-2 text-sm font-medium text-slate-700">
                            <Award className="mx-auto mb-2 h-8 w-8 text-blue-600" />
                            Certificates
                        </div>
                        <div className="px-2 text-sm font-medium text-slate-700">
                            <Users className="mx-auto mb-2 h-8 w-8 text-blue-600" />
                            Learn<br />Anywhere
                        </div>
                    </div>
                </section>

                <section className="mx-auto w-full max-w-2xl rounded-[28px] border border-slate-100 bg-white/95 p-6 shadow-[0_18px_60px_-28px_rgba(30,64,175,0.28)] sm:p-9 lg:p-10">
                    <div className="mb-5 flex items-center justify-center gap-2 text-xl font-extrabold tracking-tight text-slate-950 lg:hidden">
                        <GraduationCap className="h-7 w-7 text-blue-600" />
                        <span>Study<span className="text-blue-600">Hub</span></span>
                    </div>
                    <div className="mb-6 text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Create Account</h2>
                        <p className="mt-2 text-base text-slate-500 sm:text-lg">Fill in your details to get started</p>
                    </div>
                    {error && (
                        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {error}
                        </div>
                    )}
                    <div className="mb-5">
                        <GoogleSignInButton
                            onCredential={handleGoogleCredential}
                            onError={setError}
                            disabled={loading}
                        />
                    </div>
                    <div className="mb-5 flex items-center gap-4 text-sm text-slate-500">
                        <span className="h-px flex-1 bg-slate-200" />
                        <span>OR</span>
                        <span className="h-px flex-1 bg-slate-200" />
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-2 block text-base font-semibold text-slate-900">Full Name</label>
                            <div className="flex h-[52px] items-center gap-3 rounded-2xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                                <User className="h-5 w-5 shrink-0 text-slate-500" />
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    className="h-full w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="mb-2 block text-base font-semibold text-slate-900">Email Address</label>
                            <div className="flex h-[52px] items-center gap-3 rounded-2xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                                <Mail className="h-5 w-5 shrink-0 text-slate-500" />
                                <input
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className="h-full w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="mb-2 block text-base font-semibold text-slate-900">Password</label>
                            <div className="flex h-[52px] items-center gap-3 rounded-2xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                                <Lock className="h-5 w-5 shrink-0 text-slate-500" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    minLength={8}
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="h-full w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="shrink-0 text-slate-500 hover:text-blue-600"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 text-lg font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                            {!loading && <ArrowRight className="h-5 w-5" />}
                        </button>
                    </form>
                    <p className="mt-5 text-center text-sm text-slate-600 sm:text-base">
                        Already have an account?{" "}
                        <button
                            type="button"
                            onClick={() =>
                                setCurrentView(
                                    "login",
                                    returnTo ? { returnTo } : {}
                                )
                            }
                            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                        >
                            Sign In
                        </button>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default RegisterPage;
