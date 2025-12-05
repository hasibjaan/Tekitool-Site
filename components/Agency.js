"use client";
import { motion } from "framer-motion";

const subtopics = [
    {
        title: "Our Vision",
        description: "To redefine the digital landscape through innovation and creativity. We strive to push the boundaries of what is possible, creating solutions that not only meet today's needs but anticipate tomorrow's challenges.",
    },
    {
        title: "Our Mission",
        description: "Empowering businesses with cutting-edge technology and design solutions. We are dedicated to providing our clients with the tools they need to succeed in a rapidly evolving digital world.",
    },
    {
        title: "Our Values",
        description: "Integrity, Excellence, Collaboration, and Continuous Learning. We believe in doing the right thing, always aiming for the highest quality in our work.",
    },
    {
        title: "Our Process",
        description: "Streamlined workflows that ensure timely delivery and exceptional quality. From the initial consultation to the final launch, every step is meticulously planned and executed.",
    },
    {
        title: "Global Reach",
        description: "Connecting with audiences worldwide through localized strategies. We understand the nuances of different markets and tailor our approach to resonate with diverse cultures.",
    },
];

const Agency = () => {
    return (
        <section className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-12">
                    {/* Left Column: Title */}
                    <div className="md:w-1/2 sticky top-24 h-fit pr-12">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="font-bold tracking-wider uppercase mb-4 block"
                        >
                            <span className="text-primary">* </span><span className="text-white">Our Agency</span>
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-light leading-tight"
                        >
                            Crafting <span className="text-primary font-bold">unique digital experiences</span> that elevate your brand
                        </motion.h2>
                    </div>

                    {/* Right Column: Subtopics */}
                    <div className="md:w-1/2 relative pl-12 border-l border-white/10">
                        <div className="space-y-16">
                            {subtopics.map((topic, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    className="group relative"
                                >
                                    {/* Circle Indicator */}
                                    <div className="absolute -left-[59px] top-1 w-5 h-5 rounded-full border-2 border-primary bg-black group-hover:bg-primary transition-colors duration-300 z-10"></div>
                                    {/* Content */}
                                    <div>
                                        <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                                            {topic.title}
                                        </h3>
                                        <p className="text-gray-400 leading-relaxed text-lg font-normal">
                                            {topic.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Agency;
