"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { itinerary } from "@/lib/itinerary";
import { cn } from "@/lib/utils";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";

export function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <div ref={containerRef} className="relative container mx-auto px-4 py-20">

            {/* Central Line (Desktop) */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-emerald-deep/20 -translate-x-1/2 md:translate-x-0 hidden md:block">
                <motion.div
                    style={{ height: lineHeight }}
                    className="w-full bg-tropical-green origin-top"
                />
            </div>

            <div className="space-y-24">
                {itinerary.map((day, index) => (
                    <TimelineNode key={day.id} day={day} index={index} />
                ))}
            </div>
        </div>
    );
}

function TimelineNode({ day, index }: { day: any; index: number }) {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={cn(
                "relative flex flex-col md:flex-row items-center gap-8 md:gap-16",
                isEven ? "md:flex-row" : "md:flex-row-reverse"
            )}
        >
            {/* Central Day Marker */}
            <div className="absolute left-4 md:left-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white border-4 border-tropical-green z-10 -translate-x-1/2 flex items-center justify-center shadow-xl transform translate-y-[-50%] md:translate-y-0 top-0 md:top-auto font-serif font-bold text-emerald-deep text-base md:text-lg">
                Day {day.id}
            </div>

            {/* Content Card */}
            <div className={cn("w-full md:w-1/2 pl-12 md:pl-0", isEven ? "md:text-right" : "md:text-left")}>
                <div className={cn("flex items-center gap-2 mb-2 md:mb-4 text-tropical-green", isEven ? "md:justify-end" : "md:justify-start")}>
                    <Calendar size={18} />
                    <span className="uppercase tracking-widest text-xs md:text-sm font-bold">Itinerary</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-serif font-bold text-emerald-deep mb-4">{day.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{day.shortDescription}</p>

                <div className={cn("flex gap-2 mb-6 text-sm font-medium", isEven ? "md:justify-end" : "md:justify-start")}>
                    {day.highlights.slice(0, 2).map((h: string) => (
                        <span key={h} className="bg-ocean-blue/10 text-ocean-blue px-3 py-1 rounded-full">{h}</span>
                    ))}
                </div>

                <Link
                    href={`/day/${day.slug}`}
                    className="inline-flex items-center gap-2 text-emerald-deep font-bold hover:text-tropical-green transition-colors group"
                >
                    View Full Itinerary <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            {/* Image Preview - Floating */}
            <div className="w-full md:w-1/2 pl-12 md:pl-0">
                <Link href={`/day/${day.slug}`} className="block group perspective-1000">
                    <motion.div
                        whileHover={{ y: -10, rotateX: 2, rotateY: isEven ? -2 : 2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="relative aspect-video w-full rounded-2xl shadow-2xl overflow-hidden bg-white"
                    >
                        <Image
                            src={day.images[0]}
                            alt={day.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    </motion.div>
                </Link>
            </div>

        </motion.div>
    );
}
