"use client";

import { useState } from "react";
import { DayItinerary } from "@/lib/itinerary";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar, Clock, MapPin, ArrowLeft, ArrowRight,
    Camera, Utensils, Ticket, Bus, Bed,
    Info, Sun, CheckCircle, Navigation
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DayDetailClientProps {
    day: DayItinerary;
    prevDay?: DayItinerary;
    nextDay?: DayItinerary;
}

export function DayDetailClient({ day, prevDay, nextDay }: DayDetailClientProps) {
    const [activeTab, setActiveTab] = useState<"experience" | "itinerary" | "guide">("experience");

    const getIcon = (type: string | undefined) => {
        switch (type) {
            case "food": return <Utensils size={18} />;
            case "camera": return <Camera size={18} />;
            case "ticket": return <Ticket size={18} />;
            case "bus": return <Bus size={18} />;
            case "bed": return <Bed size={18} />;
            case "plane": return <MapPin size={18} />;
            default: return <Clock size={18} />;
        }
    };

    return (
        <div className="bg-sand-cream min-h-screen pb-20">
            {/* Hero Section */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gray-900">
                    {/* Dynamic hero image from data */}
                    <div
                        className="w-full h-full opacity-60 bg-cover bg-center transition-all duration-700"
                        style={{ backgroundImage: `url(${day.images[0] || 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2532&auto=format&fit=crop'})` }}
                    />
                    {/* Fallback pattern */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 container mx-auto px-4 pb-12 text-white z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-tropical-green px-4 py-2 rounded-full mb-6 text-sm font-bold shadow-lg">
                            <Calendar size={16} /> Day {day.id} of 7
                        </div>
                        <h1 className="text-4xl md:text-7xl font-serif font-bold mb-4 leading-tight">{day.title}</h1>
                        <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-light">{day.shortDescription}</p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">

                {/* Main Content Area */}
                <div className="lg:col-span-2">
                    {/* Tabs */}
                    <div className="flex items-center gap-2 mb-8 border-b border-gray-200 overflow-x-auto pb-1">
                        {[
                            { id: "experience", label: "The Experience", icon: Sun },
                            { id: "itinerary", label: "Detailed Itinerary", icon: Clock },
                            { id: "guide", label: "Practical Guide", icon: Info },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={cn(
                                    "px-6 py-4 font-bold text-sm md:text-base flex items-center gap-2 transition-all relative whitespace-nowrap",
                                    activeTab === tab.id ? "text-emerald-deep" : "text-gray-400 hover:text-emerald-deep/70"
                                )}
                            >
                                <tab.icon size={18} />
                                {tab.label}
                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute bottom-0 left-0 right-0 h-1 bg-tropical-green rounded-t-full"
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white rounded-3xl p-8 shadow-sm"
                        >
                            {activeTab === "experience" && (
                                <div className="prose prose-lg prose-emerald max-w-none text-gray-600">
                                    <div dangerouslySetInnerHTML={{ __html: day.extendedDescription || day.description }} />

                                    <div className="mt-8 pt-8 border-t border-gray-100">
                                        <h3 className="text-emerald-deep font-serif font-bold text-2xl mb-6">Today's Highlights</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {day.highlights.map(h => (
                                                <div key={h} className="flex items-center gap-3 bg-sand-cream/50 p-4 rounded-xl">
                                                    <div className="w-10 h-10 rounded-full bg-tropical-green/10 flex items-center justify-center text-tropical-green shrink-0">
                                                        <CheckCircle size={20} />
                                                    </div>
                                                    <span className="font-bold text-emerald-deep">{h}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Gallery Placeholder */}
                                    <div className="mt-12 grid grid-cols-2 gap-4">
                                        {day.images.map((img, idx) => (
                                            <div key={idx} className={cn("relative rounded-2xl overflow-hidden shadow-md h-48 bg-gray-200 group", idx === 0 ? "col-span-2 h-64" : "")}>
                                                <img
                                                    src={img}
                                                    alt={`Gallery image ${idx + 1}`}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === "itinerary" && (
                                <div className="space-y-8 relative pl-4">
                                    <div className="absolute left-[27px] top-4 bottom-4 w-[2px] bg-gray-100" />
                                    {day.activities.map((activity, idx) => (
                                        <div key={idx} className="relative pl-24">
                                            <div className="absolute left-0 top-0 w-14 h-14 bg-white rounded-full flex items-center justify-center border-4 border-sand-cream z-10 shadow-sm">
                                                <div className="w-10 h-10 bg-ocean-blue/10 rounded-full flex items-center justify-center text-ocean-blue">
                                                    {getIcon(activity.icon)}
                                                </div>
                                            </div>
                                            <div className="pt-2">
                                                <span className="text-sm font-bold text-tropical-green uppercase tracking-wider block mb-1">
                                                    {activity.time}
                                                </span>
                                                <p className="text-emerald-deep font-medium text-lg leading-relaxed">
                                                    {activity.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === "guide" && (
                                <div className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="bg-sand-cream/30 p-6 rounded-2xl">
                                            <h3 className="font-bold text-emerald-deep mb-4 flex items-center gap-2"><Utensils size={20} /> Dining</h3>
                                            <ul className="space-y-3 text-sm text-gray-600">
                                                {day.dining?.lunch && <li><span className="font-bold text-gray-800">Lunch:</span> {day.dining.lunch}</li>}
                                                {day.dining?.dinner && <li><span className="font-bold text-gray-800">Dinner:</span> {day.dining.dinner}</li>}
                                            </ul>
                                        </div>
                                        <div className="bg-sand-cream/30 p-6 rounded-2xl">
                                            <h3 className="font-bold text-emerald-deep mb-4 flex items-center gap-2"><Bus size={20} /> Logistics</h3>
                                            <ul className="space-y-3 text-sm text-gray-600">
                                                {day.logistics?.transport && <li><span className="font-bold text-gray-800">Transport:</span> {day.logistics.transport}</li>}
                                                {day.logistics?.accommodation && <li><span className="font-bold text-gray-800">Stay:</span> {day.logistics.accommodation}</li>}
                                            </ul>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-emerald-deep mb-4 text-xl">Inside Tips</h3>
                                        <div className="grid gap-4">
                                            {day.tips?.map((tip, idx) => (
                                                <div key={idx} className="flex items-start gap-4 p-4 border border-tropical-green/20 rounded-xl bg-tropical-green/5">
                                                    <Info className="text-tropical-green shrink-0 mt-1" size={20} />
                                                    <p className="text-emerald-deep">{tip}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-8">
                    {/* Inclusions Card */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="font-serif font-bold text-emerald-deep text-xl mb-6">What's Included</h3>
                        <ul className="space-y-3">
                            {day.inclusions?.map((inc, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-600 text-sm">
                                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                                        <CheckCircle size={14} />
                                    </div>
                                    {inc}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col gap-4">
                        {prevDay && (
                            <Link href={`/day/${prevDay.slug}`} className="group flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-tropical-green/20">
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-tropical-green group-hover:text-white transition-colors">
                                    <ArrowLeft size={20} />
                                </div>
                                <div>
                                    <span className="text-xs text-gray-500 uppercase font-bold">Previous</span>
                                    <p className="font-serif font-bold text-emerald-deep">Day {prevDay.id}</p>
                                </div>
                            </Link>
                        )}

                        {nextDay ? (
                            <Link href={`/day/${nextDay.slug}`} className="group flex items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-tropical-green/20 text-right">
                                <div>
                                    <span className="text-xs text-gray-500 uppercase font-bold">Next</span>
                                    <p className="font-serif font-bold text-emerald-deep">Day {nextDay.id}</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-tropical-green group-hover:text-white transition-colors">
                                    <ArrowRight size={20} />
                                </div>
                            </Link>
                        ) : (
                            <Link href="/" className="group flex items-center justify-center gap-2 bg-ocean-blue/10 p-4 rounded-xl text-ocean-blue font-bold hover:bg-ocean-blue hover:text-white transition-colors">
                                Back to Overview
                            </Link>
                        )}
                    </div>

                    {/* CTA */}
                    <Link href="/book" className="block w-full bg-sunset-orange hover:bg-orange-600 text-white text-center py-4 rounded-xl font-bold transition-colors shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-1">
                        Book Entire Trip
                    </Link>
                </div>
            </div>
        </div>
    );
}
