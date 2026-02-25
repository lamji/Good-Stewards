"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import LanguageToggle from "./LanguageToggle";

export default function Navbar() {
    const t = useTranslations("Navbar");
    const pathname = usePathname();

    const isActive = (path: string) => {
        if (path === "/" && pathname === "/") return true;
        if (path !== "/" && pathname.startsWith(path)) return true;
        return false;
    };

    return (
        <nav className="fixed top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
                        G
                    </div>
                    <span className="text-xl font-bold tracking-tight text-blue-600">
                        GoodStewards
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    <Link 
                        href="/" 
                        className={`text-sm font-medium transition-colors ${
                            isActive("/") 
                                ? "text-blue-600" 
                                : "hover:text-blue-600"
                        }`}
                    >
                        {t("home")}
                    </Link>
                    <Link 
                        href="/about-us" 
                        className={`text-sm font-medium transition-colors ${
                            isActive("/about-us") 
                                ? "text-blue-600" 
                                : "hover:text-blue-600"
                        }`}
                    >
                        {t("about")}
                    </Link>
                    <Link 
                        href="/services" 
                        className={`text-sm font-medium transition-colors ${
                            isActive("/services") 
                                ? "text-blue-600" 
                                : "hover:text-blue-600"
                        }`}
                    >
                        {t("services")}
                    </Link>
                    <Link 
                        href="/hire" 
                        className={`text-sm font-medium transition-colors ${
                            isActive("/hire") 
                                ? "text-blue-600" 
                                : "hover:text-blue-600"
                        }`}
                    >
                        {t("hire")}
                    </Link>
                    <Link 
                        href="/apply" 
                        className={`text-sm font-medium transition-colors ${
                            isActive("/apply") 
                                ? "text-blue-600" 
                                : "hover:text-blue-600"
                        }`}
                    >
                        {t("apply")}
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <LanguageToggle />
                    <Link href="/login">
                        <Button variant="ghost" className="hidden sm:inline-flex">{t("login")}</Button>
                    </Link>
                    <Link href="/signup">
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">{t("signup")}</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
