"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { Plane } from "lucide-react";

const GlobeLoader = () => (
    <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Stylized Rotating Earth */}
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
                rotate: 360
            }}
            transition={{
                scale: { duration: 0.5 },
                opacity: { duration: 0.5 },
                rotate: { repeat: Infinity, duration: 8, ease: "linear" }
            }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-tropical-green to-ocean-blue shadow-[0_0_60px_rgba(16,185,129,0.4)] relative overflow-hidden z-10"
        >
            {/* Simple Landmasses */}
            <div className="absolute inset-0">
                <div className="absolute top-4 left-6 w-16 h-10 bg-white/20 rounded-full blur-sm" />
                <div className="absolute bottom-10 right-6 w-20 h-12 bg-white/20 rounded-full blur-sm" />
                <div className="absolute top-16 right-10 w-8 h-8 bg-white/20 rounded-full blur-sm" />
                {/* Extra details for better rotation feel */}
                <div className="absolute top-1/2 left-2 w-10 h-6 bg-white/10 rounded-full blur-sm -translate-y-1/2" />
                <div className="absolute bottom-4 left-10 w-8 h-8 bg-white/15 rounded-full blur-sm" />
            </div>
        </motion.div>

        {/* Outer Glow Ring */}
        <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute w-40 h-40 border-2 border-tropical-green/30 rounded-full blur-md"
        />
    </div>
);

export function PageTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
            >
                {children}
            </motion.div>

            {/* Premium Orbit Loader */}
            <motion.div
                className="fixed inset-0 z-[100] pointer-events-none flex flex-col items-center justify-center bg-sand-cream/95 backdrop-blur-md"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                key={`loader-${pathname}`}
            >
                <GlobeLoader />
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-4 text-emerald-deep font-serif italic tracking-widest text-sm uppercase"
                >
                    Preparing your island escape...
                </motion.p>
            </motion.div>
        </AnimatePresence>
    );
}
