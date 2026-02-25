import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import HowItWorks from "@/components/HowItWorks";
import Mission from "@/components/Mission";
import BusinessHours from "@/components/BusinessHours";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

import { setRequestLocale } from 'next-intl/server';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <Features />
        {/* <HowItWorks /> */}
        {/* <Mission /> */}
        <BusinessHours />
      </main>
      <Footer />
    </div>
  );
}
