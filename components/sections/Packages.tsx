"use client";

import { motion } from "framer-motion";
import { Check, Rocket, Bot, Zap, ShoppingBag, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const packages = [
    {
        title: "Startup Launch Kit",
        price: "Starter",
        icon: Rocket,
        features: ["Professional Website", "Logo Design", "Marketing Setup", "Basic SEO"],
        popular: false,
    },
    {
        title: "AI Automation Kit",
        price: "Trending",
        icon: Bot,
        features: ["Custom Chatbot", "Analytics Dashboard", "Workflow Automation", "AI Integration"],
        popular: true,
    },
    {
        title: "Brand Boost Kit",
        price: "Growth",
        icon: Zap,
        features: ["Brand Identity Design", "Advanced SEO", "Ad Campaign Setup", "Social Media Plan"],
        popular: false,
    },
    {
        title: "E-Commerce Solution",
        price: "Business",
        icon: ShoppingBag,
        features: ["Shopify/Custom Store", "Payment Gateway", "Inventory System", "Marketing Suite"],
        popular: false,
    },
    {
        title: "Tech Support Plan",
        price: "Maintenance",
        icon: Wrench,
        features: ["24/7 Monitoring", "Regular Updates", "Security Patches", "Priority Support"],
        popular: false,
    },
];

export function Packages() {
    return (
        <section id="packages" className="py-20 bg-black/50 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background via-primary/5 to-background pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        Business <span className="text-primary">Packages</span>
                    </motion.h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        All-in-one solutions designed to accelerate your growth.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={cn(
                                "relative p-6 rounded-2xl border bg-card hover:border-primary/50 transition-all duration-300 flex flex-col",
                                pkg.popular ? "border-primary shadow-[0_0_20px_rgba(0,174,239,0.15)]" : "border-white/10"
                            )}
                        >
                            {pkg.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-6 flex justify-center">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <pkg.icon size={24} />
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-center mb-2">{pkg.title}</h3>
                            <div className="text-center text-sm text-primary font-medium mb-6 uppercase tracking-wider">
                                {pkg.price}
                            </div>

                            <ul className="space-y-3 mb-8 flex-grow">
                                {pkg.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start text-sm text-gray-400">
                                        <Check size={16} className="text-primary mr-2 mt-0.5 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={cn(
                                "w-full py-2 rounded-lg text-sm font-semibold transition-all",
                                pkg.popular
                                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                    : "bg-white/5 text-white hover:bg-white/10"
                            )}>
                                Choose Plan
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
