"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CallToAction() {
    return (
        <section className="relative overflow-hidden bg-blue-600 py-16 sm:py-24">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-blue-500 opacity-20 blur-3xl"></div>
                <div className="absolute -bottom-1/2 -left-1/2 w-full h-full rounded-full bg-white opacity-10 blur-3xl"></div>
            </div>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                    viewport={{ once: true }}
                    className="rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 p-8 sm:p-16 shadow-2xl overflow-hidden"
                >
                    <div className="lg:flex lg:items-center lg:justify-between w-full h-full gap-12 relative z-10">
                        <div className="lg:w-2/3">
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl drop-shadow-sm"
                            >
                                Find Your Perfect Domestic Helper Today!
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                viewport={{ once: true }}
                                className="mt-6 max-w-3xl text-lg sm:text-xl text-blue-50 leading-relaxed"
                            >
                                At Good Stewards Recruitment Agency, we prioritize ethical sourcing and quality placements. Our dedicated team ensures that every domestic helper is carefully screened and matched to meet your family&apos;s unique needs. Contact us now to start your journey towards a reliable and trustworthy domestic helper!
                            </motion.p>
                        </div>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="mt-10 flex lg:mt-0 lg:shrink-0 lg:w-1/3 justify-start lg:justify-end"
                        >
                            <Button size="lg" className="w-full sm:w-auto bg-white text-blue-600 hover:bg-blue-50 hover:scale-105 transition-all duration-300 font-bold px-8 py-6 h-14 text-lg items-center gap-2 rounded-xl shadow-xl hover:shadow-white/25">
                                Contact Us <ArrowRight className="h-6 w-6" />
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
