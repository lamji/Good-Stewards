"use client";

import { UserPlus, FileText, Search, CheckCircle } from "lucide-react";
import { useTranslations } from "next-intl";

export default function HowItWorks() {
    const t = useTranslations("HowItWorks");

    const steps = [
        {
            title: t("step0_title"),
            description: t("step0_desc"),
            icon: <UserPlus className="h-6 w-6 text-blue-600" />,
            bg: "bg-blue-50",
        },
        {
            title: t("step1_title"),
            description: t("step1_desc"),
            icon: <FileText className="h-6 w-6 text-indigo-600" />,
            bg: "bg-indigo-50",
        },
        {
            title: t("step2_title"),
            description: t("step2_desc"),
            icon: <Search className="h-6 w-6 text-purple-600" />,
            bg: "bg-purple-50",
        },
        {
            title: t("step3_title"),
            description: t("step3_desc"),
            icon: <CheckCircle className="h-6 w-6 text-green-600" />,
            bg: "bg-green-50",
        },
    ];

    return (
        <section className="bg-zinc-50 py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-600">{t("badge")}</h2>
                    <p className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        {t("title")}
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="relative rounded-2xl bg-white p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
                        >
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${step.bg}`}>
                                {step.icon}
                            </div>
                            <h3 className="mt-6 text-xl font-bold text-gray-900">{step.title}</h3>
                            <p className="mt-3 text-sm text-gray-500 line-clamp-3">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
