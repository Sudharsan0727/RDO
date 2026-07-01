"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section id="home" className="relative h-screen w-full overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1455849318743-b2233052fcff?q=80&w=2069&auto=format&fit=crop')",
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
            </div>

            <div className="relative h-full container mx-auto px-6 flex flex-col justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-2xl text-white"
                >
                    <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-brand-orange bg-brand-orange/10 border border-brand-orange/20 rounded-full uppercase backdrop-blur-sm">
                        Est. 2007 • Tamil Nadu
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6">
                        Healthcare for <span className="text-brand-orange">Rural Spirit</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-lg">
                        Building healthier rural communities across Tamil Nadu through accessible healthcare, dignity, and compassion.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="#about"
                            className="group flex items-center justify-center gap-2 px-8 py-4 bg-brand-green text-white rounded-full font-medium hover:bg-green-800 transition-all shadow-lg hover:shadow-green-900/20"
                        >
                            Our Mission
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="#programs"
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-medium hover:bg-white hover:text-brand-green transition-all"
                        >
                            View Programs
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce"
            >
                <span className="text-xs tracking-widest uppercase">Scroll Down</span>
            </motion.div>
        </section>
    );
}
