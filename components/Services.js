"use client";
import { motion } from "framer-motion";
import { FiPenTool, FiLayout, FiTrendingUp, FiCpu, FiShoppingCart, FiSmartphone } from "react-icons/fi";

const services = [
    {
        title: "Custom Branding",
        description: "Build a unique identity that resonates with your audience and stands out in the market.",
        icon: <FiPenTool className="w-8 h-8" />,
    },
    {
        title: "Website Design",
        description: "Stunning, responsive websites designed to convert visitors into loyal customers.",
        icon: <FiLayout className="w-8 h-8" />,
    },
    {
        title: "Digital Marketing",
        description: "Data-driven strategies to increase your reach and grow your business online.",
        icon: <FiTrendingUp className="w-8 h-8" />,
    },
    {
        title: "Strategy Consulting",
        description: "Expert advice to navigate the digital landscape and optimize your operations.",
        icon: <FiCpu className="w-8 h-8" />,
    },
    {
        title: "E-Commerce Platform",
        description: "Robust online stores with seamless checkout experiences and inventory management.",
        icon: <FiShoppingCart className="w-8 h-8" />,
    },
    {
        title: "Mobile App Development",
        description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
        icon: <FiSmartphone className="w-8 h-8" />,
    },
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-black relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-bold tracking-wider uppercase mb-4 block"
                    >
                        <span className="text-primary">* </span><span className="text-white">Our Services</span>
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-light mb-1 text-white"
                    >
                        Our digital services to <br /> <span className="font-bold text-primary">grow your brand</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-2xl font-normal text-left mt-4"
                    >
                        Comprehensive digital solutions tailored to your business needs.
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
                            className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group"
                        >
                            <div className="mb-6 text-primary group-hover:text-white transition-colors duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors duration-300">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed font-normal">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
