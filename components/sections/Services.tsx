"use client";

import { motion } from "framer-motion";
import {
    Code2,
    BrainCircuit,
    ShieldCheck,
    Palette,
    Megaphone
} from "lucide-react";

const services = [
    {
        title: "Software & Web Development",
        icon: Code2,
        description: "Custom Software, Full-Stack Web, Mobile Apps (Android/iOS), Backend API & Integrations.",
        features: ["Custom Software", "Full-Stack Web", "Mobile Apps", "API Integrations"],
        color: "text-blue-400",
        bg: "bg-blue-400/10",
        border: "border-blue-400/20",
    },
    {
        title: "Data & AI Services",
        icon: BrainCircuit,
        description: "AI Chatbots, Data Analytics, Machine Learning Models, and Business Automation.",
        features: ["AI Chatbots", "Data Analytics", "ML Models", "Automation"],
        color: "text-purple-400",
        bg: "bg-purple-400/10",
        border: "border-purple-400/20",
    },
    {
        title: "DevOps & Cybersecurity",
        icon: ShieldCheck,
        description: "Cloud Infrastructure (AWS/GCP), CI/CD Pipelines, Security Audits, and Monitoring.",
        features: ["Cloud Setup", "CI/CD Pipelines", "Security Audits", "Disaster Recovery"],
        color: "text-green-400",
        bg: "bg-green-400/10",
        border: "border-green-400/20",
    },
    {
        title: "Creative Design & Media",
        icon: Palette,
        description: "Branding, UI/UX Design, Video Editing, Motion Graphics, and Photo Retouching.",
        features: ["UI/UX Design", "Branding", "Video Editing", "Motion Graphics"],
        color: "text-pink-400",
        bg: "bg-pink-400/10",
        border: "border-pink-400/20",
    },
    {
        title: "Content & Marketing",
        icon: Megaphone,
        description: "SEO Content, Social Media Management, Digital Marketing, and Brand Strategy.",
        features: ["SEO Writing", "Social Media", "Digital Ads", "Brand Strategy"],
        color: "text-orange-400",
        bg: "bg-orange-400/10",
        border: "border-orange-400/20",
    },
];

export function Services() {
    return (
        <section id="services" className="py-20 bg-background relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        Our <span className="text-primary">Services</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-2xl mx-auto"
                    >
                        Comprehensive technology solutions tailored to scale your business.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className={`p-8 rounded-2xl border ${service.border} bg-card hover:bg-white/5 transition-all duration-300 group`}
                        >
                            <div className={`w-14 h-14 rounded-xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <service.icon className={`w-8 h-8 ${service.color}`} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                {service.description}
                            </p>
                            <ul className="space-y-2">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-sm text-gray-500">
                                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${service.bg.replace('/10', '')}`} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
