"use client";

import { ShieldCheck, Heart, Users } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Mission() {
    const t = useTranslations("Mission");

    return (
        <section className="py-24 overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                                {t("title")}
                            </h2>
                            <p className="mt-4 text-lg text-gray-500">
                                {t("desc")}
                            </p>
                        </div>

                        <div className="space-y-6">
                            {[
                                {
                                    title: t("item0_title"),
                                    description: t("item0_desc"),
                                    icon: <ShieldCheck className="h-6 w-6 text-blue-600" />,
                                },
                                {
                                    title: t("item1_title"),
                                    description: t("item1_desc"),
                                    icon: <Heart className="h-6 w-6 text-pink-600" />,
                                },
                                {
                                    title: t("item2_title"),
                                    description: t("item2_desc"),
                                    icon: <Users className="h-6 w-6 text-orange-600" />,
                                },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-50">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">{item.title}</h4>
                                        <p className="mt-1 text-gray-500 text-sm">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 lg:mt-0 relative">
                        <div className="aspect-square rounded-3xl bg-blue-600/5 p-8 relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                <ShieldCheck className="h-64 w-64 text-blue-600" />
                            </div>
                            <div className="relative z-10 h-full w-full rounded-2xl bg-white shadow-xl p-8 flex flex-col justify-center">
                                <h3 className="text-2xl font-bold text-blue-600 mb-4 italic">{t("quote")}</h3>
                                <p className="text-gray-600 leading-relaxed uppercase tracking-widest text-xs font-semibold mb-2">{t("badge")}</p>
                                <p className="text-gray-500">
                                    {t("quote_desc")}
                                </p>
                            </div>
                        </div>
                        {/* Decorative dot grid */}
                        <div className="absolute -bottom-6 -right-6 h-32 w-32 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #2563eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
