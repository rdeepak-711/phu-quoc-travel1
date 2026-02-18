import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { CheckCircle2, Heart, Award, MapPin } from "lucide-react";
import { ABOUT_CONTENT } from "@/content/about";

export const metadata: Metadata = {
    title: `${ABOUT_CONTENT.metadata.title} | ${SITE_CONFIG.name}`,
    description: ABOUT_CONTENT.metadata.description,
};

export default function AboutPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={ABOUT_CONTENT.hero.image}
                        alt={ABOUT_CONTENT.hero.title}
                        fill
                        className="object-cover brightness-75"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sand-cream to-black/30" />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-4 md:mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 leading-tight">
                        {ABOUT_CONTENT.hero.title}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-xl md:max-w-2xl mx-auto font-medium">
                        {ABOUT_CONTENT.hero.subtitle}
                    </p>
                </div>
            </section>

            {/* Narrative Section */}
            <section className="py-12 md:py-20 bg-sand-cream">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-sm font-bold uppercase tracking-widest text-tropical-green mb-2">
                                    {ABOUT_CONTENT.narrative.badge}
                                </h2>
                                <h3 className="text-4xl font-serif font-bold text-emerald-deep leading-tight">
                                    {ABOUT_CONTENT.narrative.title}
                                </h3>
                            </div>

                            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                                {ABOUT_CONTENT.narrative.paragraphs.map((p, i) => (
                                    <p key={i} dangerouslySetInnerHTML={{ __html: p.replace(/Phu Quoc Travels|NextStop Holidays/g, '<strong>$&</strong>') }} />
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-6 pt-4">
                                {ABOUT_CONTENT.narrative.stats.map((stat, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="p-2 bg-emerald-deep/10 rounded-lg text-emerald-deep">
                                            {i === 0 ? <Award className="w-6 h-6" /> : <MapPin className="w-6 h-6" />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-emerald-deep">{stat.title}</h4>
                                            <p className="text-sm text-gray-600">{stat.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="absolute -inset-4 bg-emerald-deep/5 rounded-3xl -rotate-2 scale-95 group-hover:rotate-0 group-hover:scale-100 transition-all duration-500" />
                            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
                                <Image
                                    src={ABOUT_CONTENT.narrative.teamImage.url}
                                    alt={ABOUT_CONTENT.narrative.teamImage.author}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden lg:block max-w-[240px]">
                                <p className="italic text-emerald-deep font-serif text-lg">
                                    "{ABOUT_CONTENT.narrative.teamImage.quote}"
                                </p>
                                <p className="text-sm font-bold text-tropical-green mt-2">— {ABOUT_CONTENT.narrative.teamImage.author}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values / Why Us */}
            <section className="py-24 bg-emerald-deep text-white">
                <div className="container mx-auto px-4 text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold mb-4">{ABOUT_CONTENT.values.title}</h2>
                    <div className="w-24 h-1 bg-sunset-orange mx-auto" />
                </div>

                <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12">
                    {ABOUT_CONTENT.values.items.map((item, idx) => {
                        const Icons = [Heart, CheckCircle2, Award];
                        const Icon = Icons[idx % Icons.length];
                        return (
                            <div key={idx} className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                                <div className="mb-6"><Icon className="w-8 h-8 text-sunset-orange" /></div>
                                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                                <p className="text-white/70 leading-relaxed">{item.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Hospitality Detail */}
            <section className="py-20 bg-sand-cream overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="w-full md:w-1/2 relative">
                            <div className="aspect-square relative rounded-full overflow-hidden border-8 border-white shadow-2xl">
                                <Image
                                    src={ABOUT_CONTENT.hospitality.image}
                                    alt={ABOUT_CONTENT.hospitality.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute top-0 -left-4 w-24 h-24 bg-sunset-orange rounded-full flex items-center justify-center -rotate-12 shadow-lg">
                                <span className="text-white font-bold text-center leading-tight">
                                    {ABOUT_CONTENT.hospitality.badge.split(' ').join('<br />')}
                                </span>
                            </div>
                        </div>

                        <div className="w-full md:w-1/2 space-y-6">
                            <h2 className="text-4xl font-serif font-bold text-emerald-deep leading-tight">
                                {ABOUT_CONTENT.hospitality.title}
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                {ABOUT_CONTENT.hospitality.description}
                            </p>
                            <div className="pt-4">
                                <Link
                                    href="/book"
                                    className="inline-block bg-sunset-orange hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl"
                                >
                                    {ABOUT_CONTENT.cta.buttonText}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Island Lifestyle Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                        <div className="w-full md:w-1/2 relative">
                            <div className="aspect-[4/3] relative rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src={ABOUT_CONTENT.lifestyle.image}
                                    alt={ABOUT_CONTENT.lifestyle.title}
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-tropical-green/10 rounded-full blur-3xl -z-10" />
                        </div>

                        <div className="w-full md:w-1/2 space-y-8">
                            <div>
                                <h2 className="text-sm font-bold uppercase tracking-widest text-tropical-green mb-2">
                                    {ABOUT_CONTENT.lifestyle.badge}
                                </h2>
                                <h3 className="text-4xl font-serif font-bold text-emerald-deep leading-tight">
                                    {ABOUT_CONTENT.lifestyle.title}
                                </h3>
                            </div>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                {ABOUT_CONTENT.lifestyle.description}
                            </p>
                            <ul className="space-y-4">
                                {ABOUT_CONTENT.lifestyle.points.map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-emerald-deep font-medium">
                                        <CheckCircle2 className="w-5 h-5 text-tropical-green" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="py-12 bg-white border-t border-emerald-deep/5">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <h5 className="text-xl font-bold text-emerald-deep">{ABOUT_CONTENT.cta.title}</h5>
                        <p className="text-gray-600">{ABOUT_CONTENT.cta.subtitle}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-tropical-green font-bold flex items-center gap-2 px-6 py-2 border-2 border-tropical-green rounded-full hover:bg-tropical-green hover:text-white transition-all">
                            {SITE_CONFIG.contact.email}
                        </a>
                        <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`} className="text-emerald-deep font-bold flex items-center gap-2 px-6 py-2 border-2 border-emerald-deep rounded-full hover:bg-emerald-deep hover:text-white transition-all">
                            {SITE_CONFIG.contact.phone}
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
