"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Hero() {
    const t = useTranslations("Hero");

    return (
        <section className="relative overflow-hidden bg-white pt-24 pb-12 lg:pt-32 lg:pb-24">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 opacity-10">
                <div className="h-96 w-96 rounded-full border-[40px] border-blue-600" />
            </div>
            <div className="absolute bottom-0 left-0 -translate-x-12 translate-y-12 opacity-10">
                <div className="h-48 w-48 rounded-full bg-blue-600" />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                    <div className="sm:text-center md:mx-auto md:max-w-2xl lg:col-span-6 lg:text-left flex flex-col justify-center">
                        <Badge variant="secondary" className="w-fit mb-4 px-3 py-1 text-blue-600 bg-blue-50 border-blue-100 flex gap-2 items-center">
                            <Briefcase className="h-3.5 w-3.5" />
                            <span>{t("badge")}</span>
                        </Badge>
                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                            {t("title1")} <span className="text-blue-600">{t("title2")}</span> {t("title3")}
                        </h1>
                        <p className="mt-6 text-lg text-gray-500 max-w-lg sm:mx-auto lg:mx-0">
                            {t("description")}
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:justify-center lg:justify-start">
                            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8 text-base">
                                {t("browse")}
                            </Button>
                            <div className="flex items-center gap-2 px-4">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                            <div className="h-full w-full bg-blue-100" />
                                        </div>
                                    ))}
                                </div>
                                <span className="text-sm font-medium text-gray-600">{t("stats")}</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative mt-12 sm:mx-auto sm:max-w-lg lg:col-span-6 lg:mt-0 lg:flex lg:max-w-none lg:items-center">
                        <div className="relative mx-auto w-full lg:max-w-md">
                            <div className="relative h-[500px] w-full overflow-hidden rounded-3xl shadow-2xl bg-gray-100">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop"
                                    alt="Professional working on laptop"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            {/* Floating Element */}
                            <div className="absolute -top-6 -left-6 rounded-2xl bg-white p-4 shadow-xl flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                    <Briefcase className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">Limited Time Offer</p>
                                    <p className="text-xs text-gray-500">10% Off</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
