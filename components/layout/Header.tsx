"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

import { SITE_CONFIG } from "@/lib/constants";

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-sand-cream/90 backdrop-blur-md shadow-md py-3"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link
                    href="/"
                    className={cn(
                        "text-2xl font-serif font-bold transition-colors",
                        "text-emerald-deep"
                    )}
                >
                    {SITE_CONFIG.name}
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {SITE_CONFIG.navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                item.label === "Book Now"
                                    ? "bg-sunset-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105 shadow-lg"
                                    : "font-medium hover:text-tropical-green transition-colors text-emerald-deep"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-emerald-deep"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? (
                        <X className="text-emerald-deep" />
                    ) : (
                        <Menu className="text-emerald-deep" />
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-sand-cream shadow-xl p-4 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-2">
                    {SITE_CONFIG.navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={cn(
                                item.label === "Book Now"
                                    ? "bg-sunset-orange text-white text-center py-3 rounded-lg font-bold"
                                    : "text-emerald-deep font-medium p-2 hover:bg-white/50 rounded-lg"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
}
