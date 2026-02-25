"use client";

import { motion } from "framer-motion";
import { Clock, Calendar } from "lucide-react";
import { useTranslations } from "next-intl";

export default function BusinessHours() {
    const t = useTranslations("BusinessHours");

    const businessHours = [
        { day: t("day0"), hours: t("hours0"), highlight: false },
        { day: t("day1"), hours: t("hours1"), highlight: true },
        { day: t("day2"), hours: t("hours2"), highlight: true },
        { day: t("day3"), hours: t("hours3"), highlight: true },
        { day: t("day4"), hours: t("hours4"), highlight: true },
        { day: t("day5"), hours: t("hours5"), highlight: true },
        { day: t("day6"), hours: t("hours6"), highlight: true },
    ];

    return (
        <section className="bg-white py-24 overflow-hidden relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
                            <Clock className="h-4 w-4" />
                            <span>{t("badge")}</span>
                        </div>
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl tracking-tight mb-6">
                            {t("title")}
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8">
                            {t("desc")}
                        </p>

                        <div className="relative rounded-3xl overflow-hidden shadow-2xl group ring-1 ring-gray-900/10">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop"
                                alt="Modern office"
                                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply"></div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="mt-12 lg:mt-0"
                    >
                        <div className="bg-gray-50 rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 opacity-5">
                                <Calendar className="h-32 w-32" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                                <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
                                {t("schedule")}
                            </h3>

                            <div className="space-y-4 relative z-10">
                                {businessHours.map((item, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-center justify-between py-3 border-b border-gray-200 last:border-0 ${item.day === t("day6") ? "text-blue-600 font-bold" : ""
                                            }`}
                                    >
                                        <span className="text-gray-700 font-medium">{item.day}</span>
                                        <span className={`${item.hours === t("hours0") ? "text-red-500 font-semibold" : "text-gray-900"}`}>
                                            {item.hours}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <p className="text-sm text-gray-500 italic">
                                    {t("emergency")}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
