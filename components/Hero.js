"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import ParticleBackground from "./ParticleBackground";

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#111] via-black to-black opacity-80"></div>
                <ParticleBackground />
            </div>

            <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-light tracking-tight mb-6 text-white"
                >
                    Innovative Solutions for <br />
                    <span className="text-primary font-bold">
                        Digital World
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto font-normal"
                >
                    We craft digital experiences that blend art, design, and technology to elevate your brand in the social marketing landscape.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link
                        href="#contact"
                        className="px-8 py-4 bg-primary text-black rounded-full font-bold text-lg hover:bg-white transition-colors duration-300"
                    >
                        Get Started
                    </Link>
                    <Link
                        href="#services"
                        className="px-8 py-4 bg-transparent border border-white/20 rounded-full text-white font-bold text-lg hover:border-primary hover:text-primary transition-colors duration-300"
                    >
                        View Services
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1 h-2 bg-primary rounded-full"
                    ></motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
