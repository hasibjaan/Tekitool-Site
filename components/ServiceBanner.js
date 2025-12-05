"use client";
import { motion } from "framer-motion";

const ServiceBanner = () => {
    const bannerText = "Digital Marketing * Web Design * Branding * SEO * App Development * Strategy * ";

    return (
        <div className="bg-primary overflow-hidden py-4 border-y border-white/10">
            <div className="flex whitespace-nowrap">
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 20,
                    }}
                    className="flex whitespace-nowrap"
                >
                    {[...Array(4)].map((_, i) => (
                        <span key={i} className="text-black text-2xl md:text-4xl font-bold uppercase tracking-wider mx-4">
                            {bannerText}
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default ServiceBanner;
