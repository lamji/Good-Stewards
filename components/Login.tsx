"use client";

import { useState } from "react";
import { Eye, EyeOff, Shield, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function Login() {
    const t = useTranslations("Login");
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle login logic here
        console.log("Login attempt:", { email, password });
    };

    return (
        <section className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 left-10 w-32 h-32 bg-blue-600 rounded-full"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-blue-600 rounded-full"></div>
                <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-blue-600 rounded-full"></div>
                <div className="absolute bottom-10 right-10 w-28 h-28 bg-blue-600 rounded-full"></div>
            </div>

            <div className="relative z-10 w-full max-w-md">
                {/* Logo and Brand */}
                <div className="text-center mb-8">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
                            G
                        </div>
                        <span className="text-2xl font-bold text-blue-600">
                            GoodStewards
                        </span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        {t("welcomeBack")}
                    </h2>
                    <p className="text-gray-600">
                        {t("signInToAccount")}
                    </p>
                </div>

                {/* Login Form */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                {t("email")}
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                    placeholder={t("emailPlaceholder")}
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                {t("password")}
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                    placeholder={t("passwordPlaceholder")}
                                />
                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                    ) : (
                                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember"
                                    name="remember"
                                    type="checkbox"
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                                    {t("rememberMe")}
                                </label>
                            </div>
                            <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                                {t("forgotPassword")}
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            {t("signIn")}
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">{t("orContinueWith")}</span>
                        </div>
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="py-2">
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 bg-blue-600 rounded"></div>
                                <span className="text-sm">Google</span>
                            </div>
                        </Button>
                        <Button variant="outline" className="py-2">
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 bg-gray-800 rounded"></div>
                                <span className="text-sm">Email</span>
                            </div>
                        </Button>
                    </div>

                    {/* Sign Up Link */}
                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-600">
                            {t("dontHaveAccount")}{" "}
                            <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
                                {t("signUp")}
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Trust Badge */}
                <div className="text-center mt-6">
                    <div className="inline-flex items-center gap-2 text-sm text-gray-500">
                        <Shield className="h-4 w-4" />
                        <span>{t("secureLogin")}</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
