"use client";

import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Footer() {
    const t = useTranslations("Footer");

    return (
        <footer className="bg-gray-900 pt-16 pb-8 text-gray-300">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
                                G
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">
                                GoodStewards
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-gray-400">
                            {t("desc")}
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-blue-500 transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-blue-500 transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-blue-500 transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">{t("quickLinks")}</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">{t("home")}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t("about")}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t("services")}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t("hire")}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t("apply")}</a></li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-white font-bold mb-6">{t("applyNow")}</h4>
                        <div className="space-y-4 text-sm">
                            <div className="flex gap-3">
                                <MapPin className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>Our Location in Hong Kong</span>
                            </div>
                            <div className="flex gap-3">
                                <Phone className="h-5 w-5 text-green-500 shrink-0" />
                                <span>WhatsApp: +852 8765 4321</span>
                            </div>
                            <div className="flex gap-3">
                                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>support@goodstewards.com</span>
                            </div>
                        </div>
                        <p className="text-blue-400 font-semibold pt-2">{t("getInTouch")}</p>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-white font-bold mb-6">{t("contactToday")}</h4>
                        <div className="space-y-4 text-sm">
                            <div className="flex gap-3">
                                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>Call Us: +852 1234 5678</span>
                            </div>
                            <div className="flex gap-3">
                                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>info@goodstewards.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
                    <p>© 2026 {t("rights")}</p>
                </div>
            </div>
        </footer>
    );
}
