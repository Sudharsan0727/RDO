"use client";
import { Leaf, Users, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        icon: HeartHandshake,
        title: "Compassionate Care",
        description: "Bringing medical attention and care to the doorstep of those most in need."
    },
    {
        icon: Users,
        title: "Community First",
        description: "Empowering villages to build sustainable, health-conscious ecosystems."
    },
    {
        icon: Leaf,
        title: "Sustainable Growth",
        description: "Fostering long-term development that respects the rural environment and traditions."
    }
];

export default function About() {
    return (
        <section id="about" className="py-24 bg-brand-cream">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Grid */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <motion.img
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1932&auto=format&fit=crop"
                                alt="Community work"
                                className="rounded-2xl shadow-xl w-full h-64 object-cover mt-12"
                            />
                            <motion.img
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop"
                                alt="Rural life"
                                className="rounded-2xl shadow-xl w-full h-64 object-cover"
                            />
                        </div>
                        {/* Decorative circle */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-light-green/10 rounded-full blur-3xl opacity-60" />
                    </div>

                    {/* Text Content */}
                    <div className="w-full lg:w-1/2">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-brand-orange font-semibold tracking-wider uppercase"
                        >
                            Who We Are
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-serif font-bold text-brand-green mt-4 mb-6"
                        >
                            Bridging the gap in rural healthcare services since 2007.
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-lg text-gray-600 mb-8 leading-relaxed"
                        >
                            The Rural Development Organisation Trust (RDO Trust) is dedicated to uplifting rural communities in Tamil Nadu.
                            We believe that geography should not dictate destiny. Through our focused interventions in healthcare,
                            education, and community support, we strive to bring dignity and opportunity to every village we serve.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-8"
                        >
                            <a
                                href="/pdf/RURAL DEVELOPMENT ORGANISATION TRUST  -1 (1).pdf"
                                target="_blank"
                                className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:text-orange-700 transition-colors border-b-2 border-brand-orange hover:border-orange-700 pb-1"
                            >
                                Download Digital Brochure
                            </a>
                        </motion.div>

                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex gap-4"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                                        <feature.icon size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                                        <p className="text-gray-600 mt-1">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
