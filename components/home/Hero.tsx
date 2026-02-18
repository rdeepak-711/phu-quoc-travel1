"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

import { HOME_CONTENT } from "@/content/home";

export function Hero() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % HOME_CONTENT.hero.images.length);
        }, 5000); // Change image every 5 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-emerald-950">
            {/* Background Slider */}
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={index}
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url('${HOME_CONTENT.hero.images[index]}')` }}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                />
            </AnimatePresence>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 z-0" />

            <div className="relative z-10 container mx-auto px-4 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-sm md:text-xl font-medium tracking-[0.2em] mb-4 md:mb-6 uppercase drop-shadow-md opacity-90">{HOME_CONTENT.hero.subtitle}</h2>
                    <h1 className="text-3xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 md:mb-6 leading-[1.1] drop-shadow-lg">
                        {HOME_CONTENT.hero.title}
                    </h1>
                    <div className="mb-8">
                        <span className="text-xl md:text-3xl lg:text-4xl italic font-light text-white/90 drop-shadow-md">
                            {HOME_CONTENT.hero.duration}
                        </span>
                    </div>

                    <p className="max-w-2xl mx-auto text-base md:text-lg text-white/80 mb-8 md:mb-12 leading-relaxed drop-shadow-md px-4">
                        {HOME_CONTENT.hero.description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
                        <Link
                            href="/book"
                            className="bg-sunset-orange hover:bg-orange-600 text-white px-8 py-3 md:px-10 md:py-4 rounded-full font-bold text-base md:text-lg transition-all hover:scale-105 shadow-2xl min-w-[180px] md:min-w-[200px]"
                        >
                            {HOME_CONTENT.hero.buttonPrimary}
                        </Link>
                        <button
                            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                            className="flex items-center gap-2 text-white hover:text-tropical-green transition-colors font-semibold px-6 py-4 group"
                        >
                            <span className="border-b border-white/30 group-hover:border-tropical-green transition-colors">
                                {HOME_CONTENT.hero.buttonSecondary}
                            </span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
