"use client";

import { Star, Shield, Users, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function HireHelper() {
    const t = useTranslations("HireHelper");

    return (
        <>
        {/* Hero Section */}
        <section className="py-24 overflow-hidden bg-linear-to-br from-blue-50 via-white to-blue-50 relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 left-10 w-32 h-32 bg-blue-600 rounded-full"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-blue-600 rounded-full"></div>
                <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-blue-600 rounded-full"></div>
                <div className="absolute bottom-10 right-10 w-28 h-28 bg-blue-600 rounded-full"></div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    {/* Trust Badge */}
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6">
                        <Shield className="h-5 w-5 text-blue-600" />
                        <span className="text-sm font-medium text-gray-700">Hong Kong&rsquo;s Trusted Agency</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        {t("heroTitle")}
                    </h1>
                    
                    {/* CTA Button */}
                    <div className="pt-6">
                        <Button className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                            {t("getStarted")}
                        </Button>
                    </div>
                </div>

                {/* Testimonial Card - Unique Centered Design */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-blue-100 to-transparent rounded-full -mr-16 -mt-16"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-linear-to-tr from-blue-100 to-transparent rounded-full -ml-12 -mb-12"></div>
                        
                        <div className="relative z-10">
                            {/* Star Rating */}
                            <div className="flex justify-center gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                                ))}
                            </div>

                            {/* Testimonial Content */}
                            <blockquote className="text-2xl md:text-3xl leading-relaxed text-gray-900 font-medium text-center mb-8">
                                &ldquo;{t("testimonialContent")}&rdquo;
                            </blockquote>

                            {/* Author */}
                            <div className="text-center space-y-2">
                                <div className="text-xl font-bold text-gray-900">
                                    {t("testimonialAuthor")}
                                </div>
                                <div className="text-lg text-gray-600">
                                    {t("testimonialCompany")}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Image Collage - Different Layout */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
                    <div className="relative rounded-2xl overflow-hidden aspect-square group">
                        <Image 
                            src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop"
                            alt="Professional helper"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent"></div>
                    </div>
                    <div className="relative rounded-2xl overflow-hidden aspect-square group">
                        <Image 
                            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=300&h=300&fit=crop"
                            alt="Happy family"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent"></div>
                    </div>
                    <div className="relative rounded-2xl overflow-hidden aspect-square group">
                        <Image 
                            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300&h=300&fit=crop"
                            alt="Support team"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent"></div>
                    </div>
                    <div className="relative rounded-2xl overflow-hidden aspect-square group">
                        <Image 
                            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop"
                            alt="Professional service"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mx-auto mb-4">
                            <Shield className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{t("feature1Title")}</h3>
                        <p className="text-gray-600">{t("feature1Desc")}</p>
                    </div>
                    <div className="text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mx-auto mb-4">
                            <Users className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{t("feature2Title")}</h3>
                        <p className="text-gray-600">{t("feature2Desc")}</p>
                    </div>
                    <div className="text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mx-auto mb-4">
                            <CheckCircle className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{t("feature3Title")}</h3>
                        <p className="text-gray-600">{t("feature3Desc")}</p>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA Section - Full Width */}
        <section className="py-24 bg-linear-to-br from-blue-600 to-blue-700 w-full">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        {t("ctaTitle")}
                    </h2>
                    <p className="text-xl text-blue-50 mb-8 max-w-4xl mx-auto leading-relaxed">
                        {t("ctaDescription")}
                    </p>
                    <div className="mb-12">
                        <Button className="px-8 py-4 bg-white text-blue-600 hover:bg-gray-50 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2 group">
                            {t("ctaButton")}
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}
