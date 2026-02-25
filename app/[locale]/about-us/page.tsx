import Navbar from "@/components/Navbar";
import AboutUs from "@/components/AboutUs";
import Footer from "@/components/Footer";

import { setRequestLocale } from 'next-intl/server';

export default async function AboutUsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main>
        <AboutUs />
      </main>
      <Footer />
    </div>
  );
}
