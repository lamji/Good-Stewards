"use client";

import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Welcome() {
    const t = useTranslations("Welcome");

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="relative">
                        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gray-100 ring-1 ring-gray-900/10">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
                                alt="Professional woman with laptop"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        {/* Decorative background pattern */}
                        <div className="absolute -inset-y-16 -inset-x-16 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
                    </div>

                    <div className="mt-12 lg:mt-0 space-y-8">
                        <div>
                            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl tracking-tight">
                                {t("title")}
                            </h2>
                            <p className="mt-4 text-xl font-semibold text-blue-600">
                                {t("subtitle")}
                            </p>
                        </div>

                        <div className="prose prose-lg text-gray-500">
                            <p className="leading-relaxed">
                                {t("p1")}
                            </p>
                            <p className="leading-relaxed mt-4">
                                {t("p2")}
                            </p>
                        </div>

                        <div className="pt-6 border-t border-gray-100 flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">{t("check1")}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">{t("check2")}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">{t("check3")}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
