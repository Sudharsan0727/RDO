import Link from "next/link";
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contact" className="bg-brand-green text-white/80 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center gap-2 text-white mb-6">
                            <Heart className="fill-brand-orange text-brand-orange" />
                            <span className="text-2xl font-serif font-bold">RDO Trust</span>
                        </div>
                        <p className="leading-relaxed mb-6">
                            Dedicated to serving the rural communities of Tamil Nadu with dignity, care, and compassion since 2007.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange transition-colors">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-serif font-bold text-xl mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link href="#about" className="hover:text-brand-orange transition-colors">About Us</Link>
                            </li>
                            <li>
                                <Link href="#programs" className="hover:text-brand-orange transition-colors">Our Programs</Link>
                            </li>
                            <li>
                                <Link href="#impact" className="hover:text-brand-orange transition-colors">Impact & Stories</Link>
                            </li>
                            <li>
                                <Link href="#donate" className="hover:text-brand-orange transition-colors">Donate</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-serif font-bold text-xl mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="mt-1 flex-shrink-0 text-brand-orange" size={20} />
                                <span>
                                    Rural Development Organisation Trust,<br />
                                    [Insert Street/Area from PDF],<br />
                                    Tamil Nadu, India - [Zip Code]
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="flex-shrink-0 text-brand-orange" size={20} />
                                <a href="tel:+919876543210" className="hover:text-brand-orange transition-colors">+91 [Phone Number from PDF]</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="flex-shrink-0 text-brand-orange" size={20} />
                                <a href="mailto:info@rdotrust.com" className="hover:text-brand-orange transition-colors">info@rdotrust.org</a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-white font-serif font-bold text-xl mb-6">Stay Updated</h3>
                        <p className="mb-4 text-sm">Subscribe to our newsletter to receive updates on our latest initiatives.</p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-brand-orange text-white placeholder:text-white/40"
                            />
                            <button className="w-full px-4 py-3 bg-brand-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} RDO Trust. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
