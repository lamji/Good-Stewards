"use client";

import { Star, Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Services() {
    const t = useTranslations("Services");

    return (
        <>
        <section className="py-24 overflow-hidden bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    {/* Left Side - Multiple Images Grid */}
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4">
                            {/* Main Large Image */}
                            <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden bg-gray-100 aspect-4/3">
                                <Image 
                                    src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=450&fit=crop"
                                    alt="Domestic helper with family"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Top Right Small Image */}
                            <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-square">
                                <Image 
                                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=300&h=300&fit=crop"
                                    alt="Happy family"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Bottom Right Small Image */}
                            <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-square">
                                <Image 
                                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300&h=300&fit=crop"
                                    alt="Professional helper"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        {/* Floating Badge */}
                        <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white rounded-full px-6 py-3 shadow-lg">
                            <div className="flex items-center gap-2">
                                <Star className="h-5 w-5 fill-current" />
                                <span className="font-bold">5.0 Rating</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Testimonial */}
                    <div className="mt-12 lg:mt-0 space-y-6">
                        {/* Star Rating */}
                        <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                            ))}
                        </div>

                        {/* Testimonial Content */}
                        <blockquote className="text-2xl leading-relaxed text-gray-900 font-medium">
                            &ldquo;{t("testimonialContent")}&rdquo;
                        </blockquote>

                        {/* Author */}
                        <div className="space-y-2">
                            <div className="text-xl font-bold text-gray-900">
                                {t("testimonialAuthor")}
                            </div>
                            <div className="text-lg text-gray-600">
                                {t("testimonialCompany")}
                            </div>
                        </div>

                        {/* Stats */}
                        {/* <div className="grid grid-cols-3 gap-4 py-6">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">250+</div>
                                <div className="text-sm text-gray-600">Happy Families</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">10+</div>
                                <div className="text-sm text-gray-600">Years Experience</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">100%</div>
                                <div className="text-sm text-gray-600">Satisfaction</div>
                            </div>
                        </div> */}

                        {/* CTA Button */}
                        <div className="pt-6">
                            <Button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium">
                                {t("getStarted")}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Calendar Event Section - Full Width */}
        <section className="py-16 bg-gray-50 w-full">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {/* Modern Event Card */}
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                        <div className="flex flex-col md:flex-row">
                            {/* Date Section */}
                            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 md:p-8 text-white flex flex-col items-center justify-center min-w-[140px]">
                                <Calendar className="h-8 w-8 mb-2 opacity-80" />
                                <div className="text-3xl font-bold">{t("eventDay")}</div>
                                <div className="text-lg font-medium">{t("eventMonth")}</div>
                            </div>

                            {/* Event Details */}
                            <div className="flex-1 p-6 md:p-8">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                            {t("eventTitle")}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-4 text-gray-600">
                                            <div className="flex items-center gap-2">
                                                <MapPin className="h-4 w-4" />
                                                <span>{t("eventLocation")}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="h-4 w-4" />
                                                <span>{t("eventTime")}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* CTA Button */}
                                    <div className="flex-shrink-0">
                                        <Button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center gap-2 group">
                                            {t("eventGetStarted")}
                                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Additional Event Cards */}
                   
                </div>
            </div>
        </section>

        {/* Unlock Your Family's Potential Section - Full Width */}
        <section className="py-24 bg-linear-to-br from-blue-600 to-blue-700 w-full">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    {/* Main Heading */}
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        {t("heroTitle")}
                    </h2>
                    
                    {/* Description */}
                    <p className="text-xl text-blue-50 mb-8 max-w-4xl mx-auto leading-relaxed">
                        {t("heroDescription")}
                    </p>
                    
                    {/* CTA Button */}
                    <div className="mb-12">
                        <Button className="px-8 py-4 bg-white text-blue-600 hover:bg-gray-50 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2 group">
                            {t("heroGetStarted")}
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                    
                    {/* Additional Message */}
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-5xl mx-auto">
                        <p className="text-xl text-white font-medium leading-relaxed">
                            {t("heroMessage")}
                        </p>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}
