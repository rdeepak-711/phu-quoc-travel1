"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { BOOKING_CONTENT } from "@/content/booking";

export default function BookingPage() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("submitting");

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!response.ok) throw new Error("Failed to submit");

            setStatus("success");
        } catch (error) {
            console.error(error);
            setStatus("error");
            setErrorMessage(BOOKING_CONTENT.error.message);
        }
    }

    if (status === "success") {
        return (
            <div className="min-h-screen bg-sand-cream flex items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-8 rounded-3xl shadow-xl text-center max-w-md"
                >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                        <CheckCircle size={40} />
                    </div>
                    <h1 className="text-3xl font-serif font-bold text-emerald-deep mb-4">{BOOKING_CONTENT.success.title}</h1>
                    <p className="text-gray-600 mb-8">
                        {BOOKING_CONTENT.success.message}
                    </p>
                    <button
                        onClick={() => setStatus("idle")}
                        className="bg-ocean-blue text-white px-6 py-3 rounded-full font-bold hover:bg-blue-600 transition-colors"
                    >
                        {BOOKING_CONTENT.success.buttonText}
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-sand-cream py-20">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">

                    {/* Contact Info Sidebar */}
                    <div className="bg-emerald-deep text-white p-8 md:p-12 md:w-1/3 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6">{BOOKING_CONTENT.sidebar.title}</h2>
                            <p className="text-white/80 mb-8 md:mb-12">
                                {BOOKING_CONTENT.sidebar.description}
                            </p>

                            <div className="space-y-6">
                                {BOOKING_CONTENT.sidebar.contactInfo.map((info, i) => {
                                    const Icons = [Phone, Mail, MapPin];
                                    const Icon = Icons[i % Icons.length];
                                    return (
                                        <div key={i} className="flex items-start gap-4">
                                            <Icon className="text-tropical-green mt-1 shrink-0" />
                                            <div className="min-w-0">
                                                <h3 className="font-bold text-sm uppercase tracking-wider text-white/50">{info.label}</h3>
                                                <p className="break-all">{info.value}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mt-8 md:mt-12 text-sm text-white/30">
                            {BOOKING_CONTENT.sidebar.footerNote}
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8 md:p-12 md:w-2/3">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-bold text-gray-700">{BOOKING_CONTENT.form.labels.name}</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-tropical-green focus:ring-2 focus:ring-tropical-green/20 outline-none transition-all"
                                        placeholder={BOOKING_CONTENT.form.placeholders.name}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-bold text-gray-700">{BOOKING_CONTENT.form.labels.email}</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-tropical-green focus:ring-2 focus:ring-tropical-green/20 outline-none transition-all"
                                        placeholder={BOOKING_CONTENT.form.placeholders.email}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-bold text-gray-700">{BOOKING_CONTENT.form.labels.phone}</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        id="phone"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-tropical-green focus:ring-2 focus:ring-tropical-green/20 outline-none transition-all"
                                        placeholder={BOOKING_CONTENT.form.placeholders.phone}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="passengers" className="text-sm font-bold text-gray-700">{BOOKING_CONTENT.form.labels.passengers}</label>
                                    <input
                                        type="number"
                                        name="passengers"
                                        id="passengers"
                                        min="1"
                                        defaultValue="2"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-tropical-green focus:ring-2 focus:ring-tropical-green/20 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="travelDate" className="text-sm font-bold text-gray-700">{BOOKING_CONTENT.form.labels.travelDate}</label>
                                <input
                                    type="date"
                                    name="travelDate"
                                    id="travelDate"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-tropical-green focus:ring-2 focus:ring-tropical-green/20 outline-none transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-bold text-gray-700">{BOOKING_CONTENT.form.labels.message}</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-tropical-green focus:ring-2 focus:ring-tropical-green/20 outline-none transition-all"
                                    placeholder={BOOKING_CONTENT.form.placeholders.message}
                                />
                            </div>

                            {status === "error" && (
                                <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3">
                                    <AlertCircle size={20} />
                                    {errorMessage}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === "submitting"}
                                className="w-full bg-sunset-orange hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {status === "submitting" ? BOOKING_CONTENT.form.submitButton.submitting : BOOKING_CONTENT.form.submitButton.idle}
                                {status === "idle" && <Send size={20} />}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
