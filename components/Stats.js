"use client";
import { motion, useMotionValue, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const Counter = ({ value, suffix, delay }) => {
    const ref = useRef(null);
    const motionValue = useMotionValue(0);
    const isInView = useInView(ref, { once: true });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            const controls = animate(motionValue, value, {
                duration: 2.5,
                delay: delay,
                ease: "easeOut",
                onUpdate: (latest) => {
                    setDisplayValue(Math.round(latest));
                }
            });
            return controls.stop;
        }
    }, [isInView, value, delay, motionValue]);

    return (
        <h3 ref={ref} className="text-6xl md:text-7xl font-bold text-primary mb-3">
            <motion.span>+{displayValue}</motion.span>{suffix}
        </h3>
    );
};

const Stats = () => {
    return (
        <section className="py-16 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative p-[6px] rounded-3xl bg-gradient-to-b from-primary via-primary/50 to-transparent"
                >
                    <div className="bg-black rounded-[20px] p-8 md:p-12 lg:p-16 h-full">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                            {/* Left Side: Title and Stats */}
                            <div>
                                {/* Title */}
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-12 leading-tight"
                                >
                                    Expertise that drives digital <span className="text-primary font-bold">success</span>
                                </motion.h2>

                                {/* Stats */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Stat 1 */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        <Counter value={60} suffix="%" delay={0.3} />
                                        <p className="text-gray-300 text-sm md:text-base font-normal">
                                            By optimizing your website for search engines.
                                        </p>
                                    </motion.div>

                                    {/* Stat 2 */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 }}
                                    >
                                        <Counter value={30} suffix="%" delay={0.4} />
                                        <p className="text-gray-300 text-sm md:text-base font-normal">
                                            Rise in revenue as more visitors convert into paying customers.
                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Right Side: Service Descriptions */}
                            <div className="flex flex-col justify-center gap-10">
                                {/* Service 1 */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                    className="flex gap-4 items-start"
                                >
                                    <span className="text-primary text-5xl leading-none mt-1">*</span>
                                    <div>
                                        <h4 className="text-white text-xl md:text-2xl font-bold mb-2">
                                            Social Media Management:
                                        </h4>
                                        <p className="text-gray-300 leading-relaxed font-normal">
                                            Our social media management services focus on building and enhancing your brand&apos;s online presence. We create engaging content, manage your social media accounts, and analyze performance.
                                        </p>
                                    </div>
                                </motion.div>

                                {/* Service 2 */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 }}
                                    className="flex gap-4 items-start"
                                >
                                    <span className="text-primary text-5xl leading-none mt-1">*</span>
                                    <div>
                                        <h4 className="text-white text-xl md:text-2xl font-bold mb-2">
                                            E-commerce Solutions:
                                        </h4>
                                        <p className="text-gray-300 leading-relaxed font-normal">
                                            Our e-commerce solutions are designed to create seamless online shopping experiences. From user-friendly website design to secure payment processing and inventory management.
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Stats;
