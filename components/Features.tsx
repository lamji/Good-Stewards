"use client";

import { motion, Variants } from "framer-motion";
import { useTranslations } from "next-intl";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

export default function Features() {
    const t = useTranslations("Features");

    const features = [
        {
            title: t("item0_title"),
            image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=800&auto=format&fit=crop",
            colSpan: "col-span-1 md:col-span-2",
            description: t("item0_desc"),
        },
        {
            title: t("item1_title"),
            image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop",
            colSpan: "col-span-1",
            description: t("item1_desc"),
        },
        {
            title: t("item2_title"),
            image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=800&auto=format&fit=crop",
            colSpan: "col-span-1",
            description: t("item2_desc"),
        },
        {
            title: t("item3_title"),
            image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop",
            colSpan: "col-span-1 md:col-span-2",
            description: t("item3_desc"),
        },
        {
            title: t("item4_title"),
            image: "https://images.unsplash.com/photo-1544396821-4dd40b938ad3?q=80&w=800&auto=format&fit=crop",
            colSpan: "col-span-1 md:col-span-3 lg:col-span-2",
            description: t("item4_desc"),
        },
        {
            title: t("item5_title"),
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
            colSpan: "col-span-1 md:col-span-3 lg:col-span-4",
            description: t("item5_desc"),
        },
    ];

    return (
        <section className="bg-zinc-50 py-24 overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-16 text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-6">
                        {t("title")}
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        {t("description")}
                    </p>
                </div>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className={`group relative overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 ease-out flex flex-col ${feature.colSpan}`}
                        >
                            <div className="aspect-[16/9] md:aspect-auto md:h-[300px] w-full relative overflow-hidden text-left bg-gray-100">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={feature.image}
                                    alt={feature.title}
                                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"></div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full">
                                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-200 text-sm translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
