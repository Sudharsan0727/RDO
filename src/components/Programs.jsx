"use client";
import { Stethoscope, Truck, Users2, Baby, BookOpen, HandHeart } from "lucide-react";
import { motion } from "framer-motion";

const programs = [
    {
        icon: Stethoscope,
        title: "Primary Healthcare",
        description: "Establishing accessible clinics in remote villages to treat common ailments and provide preventive care.",
        color: "bg-blue-50 text-blue-600"
    },
    {
        icon: Truck,
        title: "Mobile Medical Units",
        description: "Reaching the unreached with fully equipped ambulance services and regular medical camps.",
        color: "bg-green-50 text-green-600"
    },
    {
        icon: Baby,
        title: "Maternal & Child Health",
        description: "Ensuring safe pregnancies and healthy childhoods through nutritional support and check-ups.",
        color: "bg-pink-50 text-pink-600"
    },
    {
        icon: Users2,
        title: "Elderly Care",
        description: "Providing dignity, companionship, and medical support to the aging population in rural areas.",
        color: "bg-orange-50 text-orange-600"
    },
    {
        icon: BookOpen,
        title: "Health Education",
        description: "Empowering communities with knowledge about hygiene, sanitation, and disease prevention.",
        color: "bg-purple-50 text-purple-600"
    },
    {
        icon: HandHeart,
        title: "Women Empowerment",
        description: "Supporting women with self-help groups and vocational training for financial independence.",
        color: "bg-red-50 text-red-600"
    }
];

export default function Programs() {
    return (
        <section id="programs" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-brand-orange font-semibold tracking-wider uppercase">What We Do</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-green mt-4 mb-6">
                        Key Programs & Initiatives
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Our holistic approach addresses the root causes of poverty and poor health,
                        creating sustainable change in rural Tamil Nadu.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((program, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-brand-green/20 transition-all duration-300"
                        >
                            <div className={`w-14 h-14 rounded-xl ${program.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <program.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {program.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
