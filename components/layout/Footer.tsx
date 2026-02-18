import { SITE_CONFIG } from "@/lib/constants";
import Link from "next/link";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-emerald-deep text-sand-cream py-12">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-2xl font-serif font-bold mb-4">{SITE_CONFIG.name}</h2>
                    <p className="text-white/80 max-w-md">
                        {SITE_CONFIG.description}
                    </p>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        {SITE_CONFIG.footerNav.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} className="hover:text-tropical-green transition-colors">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-4">Contact</h3>
                    <ul className="space-y-2 text-white/80">
                        <li className="flex items-center gap-2"><Phone size={16} /> {SITE_CONFIG.contact.phone}</li>
                        <li className="flex items-center gap-2"><Mail size={16} /> {SITE_CONFIG.contact.email}</li>
                        <li className="flex gap-4 mt-4 text-tropical-green">
                            <Facebook className="cursor-pointer hover:text-white" />
                            <Instagram className="cursor-pointer hover:text-white" />
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/50 text-sm">
                © {new Date().getFullYear()} {SITE_CONFIG.copyrightOwner}. All rights reserved.
            </div>
        </footer>
    );
}
