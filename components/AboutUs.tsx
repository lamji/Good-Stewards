"use client";

import { ShieldCheck, Heart, Users, Award, Handshake, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";

export default function AboutUs() {
    const t = useTranslations("AboutUs");

    const coreValues = [
        {
            icon: <ShieldCheck className="h-8 w-8 text-blue-600" />,
            title: t("ethicalRecruitment"),
            description: t("ethicalRecruitmentDesc"),
        },
        {
            icon: <Heart className="h-8 w-8 text-pink-600" />,
            title: t("familyCentered"),
            description: t("familyCenteredDesc"),
        },
        {
            icon: <Users className="h-8 w-8 text-orange-600" />,
            title: t("integrityExcellence"),
            description: t("integrityExcellenceDesc"),
        }
    ];

    const commitments = [
        {
            icon: <Award className="h-6 w-6 text-purple-600" />,
            title: t("qualityAssurance"),
            description: t("qualityAssuranceDesc"),
        },
        {
            icon: <Handshake className="h-6 w-6 text-green-600" />,
            title: t("lastingRelationships"),
            description: t("lastingRelationshipsDesc"),
        },
        {
            icon: <Globe className="h-6 w-6 text-blue-600" />,
            title: t("globalStandards"),
            description: t("globalStandardsDesc"),
        }
    ];

    return (
        <section className="py-24 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-20">
                    <Badge variant="outline" className="mb-4 text-sm font-medium">
                        {t("badge")}
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        {t("title")}
                        <span className="text-blue-600 block">{t("titleHighlight")}</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        {t("description")}
                    </p>
                </div>

                {/* Core Values Section */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t("coreValuesTitle")}</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            {t("coreValuesDesc")}
                        </p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        {coreValues.map((value, index) => (
                            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm">
                                <CardContent className="p-8 text-center">
                                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 group-hover:bg-blue-50 transition-colors duration-300">
                                        {value.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Mission Statement */}
                <div className="mb-20">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="relative z-10">
                            <div className="max-w-4xl mx-auto text-center">
                                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                    {t("missionTitle")}
                                </h2>
                                <p className="text-xl leading-relaxed mb-8 text-blue-50">
                                    {t("missionDesc")}
                                </p>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                                        {t("badgeEthical")}
                                    </Badge>
                                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                                        {t("badgeFamily")}
                                    </Badge>
                                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                                        {t("badgeSupport")}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute top-10 right-10 w-32 h-32 bg-white/5 rounded-full"></div>
                        <div className="absolute bottom-10 left-10 w-24 h-24 bg-white/5 rounded-full"></div>
                    </div>
                </div>

                {/* Our Commitments */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t("commitmentsTitle")}</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            {t("commitmentsDesc")}
                        </p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                        {commitments.map((commitment, index) => (
                            <div key={index} className="flex gap-4 p-6 rounded-xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all duration-300">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                                    {commitment.icon}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-2">{commitment.title}</h4>
                                    <p className="text-gray-600 text-sm leading-relaxed">{commitment.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center bg-gray-50 rounded-2xl p-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        {t("ctaTitle")}
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        {t("ctaDesc")}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
                            {t("startJourney")}
                        </button>
                        <button className="px-8 py-3 bg-white text-gray-900 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors duration-200">
                            {t("learnMore")}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
