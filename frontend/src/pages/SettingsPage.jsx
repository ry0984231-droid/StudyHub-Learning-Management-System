import React, { useState } from "react";
import {
    Check,
    User,
    Mail,
    ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";

export const SettingsPage = () => {
    const { user, updateUser } = useAuth();

    const [name, setName] = useState(user?.name || "");
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [saving, setSaving] = useState(false);

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        if (trimmedName.length < 2) {
            setErrorMsg("Please enter a name with at least 2 characters.");
            setSuccessMsg("");
            return;
        }

        setSaving(true);
        setErrorMsg("");
        setSuccessMsg("");
        try {
            const response = await api.updateProfile({ name: trimmedName });
            if (!response?.success) throw new Error(response?.message || "Could not save profile.");
            updateUser(response.user || { name: trimmedName });
            setName(trimmedName);
            setSuccessMsg("Profile updated successfully.");
        } catch (error) {
            setErrorMsg(error.message || "Could not save profile.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="relative min-h-full overflow-hidden bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(219,234,254,0.55),_transparent_34%)]" />
            <main className="relative mx-auto max-w-7xl">
                <header className="mb-7">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">Account</p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Settings</h1>
                    <p className="mt-2 text-base text-slate-600">Manage your account preferences and personal information.</p>
                </header>

                {successMsg && (
                    <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        <Check className="h-4 w-4" />
                        {successMsg}
                    </div>
                )}
                {errorMsg && (
                    <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {errorMsg}
                    </div>
                )}

                <section className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-[0_16px_50px_-30px_rgba(30,64,175,0.3)]">
                    <div className="flex items-center gap-4 border-b border-slate-100 px-5 py-5 sm:px-8">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                            <User className="h-7 w-7" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-950">Profile Settings</h2>
                            <p className="mt-0.5 text-sm text-slate-600">Update your personal information</p>
                        </div>
                    </div>

                    <form onSubmit={handleSaveProfile} className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[220px_1fr] lg:gap-10">
                        <div className="flex flex-col items-center justify-center border-b border-slate-100 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-5xl font-semibold text-white shadow-lg shadow-blue-200">
                                {(name.trim() || user?.name || "U").charAt(0).toUpperCase()}
                            </div>
                            <p className="mt-3 max-w-full truncate text-base font-semibold text-slate-900">{user?.name || "Your profile"}</p>
                            <p className="mt-1 text-sm capitalize text-slate-500">{user?.role || "Member"}</p>
                        </div>

                        <div className="flex flex-col justify-center gap-5">
                            <div className="grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-900">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter your name"
                                            className="h-[52px] w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-900">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                                        <input
                                            type="email"
                                            value={user?.email || ""}
                                            disabled
                                            className="h-[52px] w-full cursor-not-allowed rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm text-slate-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                                    Your account information is private and secure.
                                </div>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex h-12 items-center justify-center rounded-2xl bg-blue-600 px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {saving ? "Saving..." : "Update Profile"}
                                </button>
                            </div>
                        </div>
                    </form>
                </section>
            </main>
        </div>
    );
};

export default SettingsPage;
