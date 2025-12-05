"use client";
import { motion, AnimatePresence, useInView, animate, useMotionValue } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Johnson",
        designation: "CEO & Founder",
        company: "TechStart",
        companyLogo: "TS", // Using initials as placeholder
        rating: 5,
        content: "Working with this team has been an absolute game-changer for our business. Their innovative approach and attention to detail transformed our digital presence beyond our expectations.",
        photo: "from-blue-600 to-purple-600" // Gradient as placeholder
    },
    {
        name: "Michael Chen",
        designation: "Marketing Director",
        company: "ArtFlow Studio",
        companyLogo: "AF",
        rating: 5,
        content: "The best design team we've ever collaborated with. They captured our brand's essence perfectly and delivered results that exceeded all our expectations. Highly recommended!",
        photo: "from-green-600 to-teal-600"
    },
    {
        name: "Emily Davis",
        designation: "Founder",
        company: "EcoLife",
        companyLogo: "EL",
        rating: 5,
        content: "Professional, creative, and technically proficient. The new platform has significantly boosted our user engagement and conversion rates. We couldn't be happier with the results.",
        photo: "from-pink-600 to-rose-600"
    },
    {
        name: "James Rodriguez",
        designation: "CTO",
        company: "InnovateTech",
        companyLogo: "IT",
        rating: 5,
        content: "Their expertise in both design and development is remarkable. They delivered a scalable solution that has become the backbone of our digital operations. Outstanding work!",
        photo: "from-orange-600 to-yellow-600"
    },
    {
        name: "Lisa Anderson",
        designation: "Product Manager",
        company: "GrowthLabs",
        companyLogo: "GL",
        rating: 4,
        content: "A truly professional team that understands the modern digital landscape. Their strategic insights and execution quality have helped us achieve remarkable growth in our market.",
        photo: "from-cyan-600 to-blue-600"
    }
];

const RatingCounter = ({ targetRating, delay }) => {
    const ref = useRef(null);
    const motionValue = useMotionValue(0);
    const isInView = useInView(ref, { once: true });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            const controls = animate(motionValue, targetRating, {
                duration: 2,
                delay: delay,
                ease: "easeOut",
                onUpdate: (latest) => {
                    setDisplayValue(latest.toFixed(1));
                }
            });
            return controls.stop;
        }
    }, [isInView, targetRating, delay, motionValue]);

    return (
        <span ref={ref} className="text-6xl md:text-7xl font-bold text-white">
            {displayValue}
        </span>
    );
};

const StarRating = ({ rating }) => {
    return (
        <div className="flex gap-1">
            {[...Array(5)].map((_, index) => (
                <Star
                    key={index}
                    className={`w-5 h-5 ${index < rating
                        ? "fill-primary text-primary"
                        : "fill-none text-gray-600"
                        }`}
                />
            ))}
        </div>
    );
};

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const handleNext = () => {
        setDirection(1);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    };

    const handlePrev = () => {
        setDirection(-1);
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    return (
        <section className="py-12 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8"
                >
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-bold tracking-wider uppercase mb-4 block"
                    >
                        <span className="text-primary">* </span><span className="text-white">Testimonials</span>
                    </motion.span>
                    <h2 className="text-3xl md:text-4xl font-light text-white leading-tight">
                        Read what they have to say <br />
                        about <span className="text-primary font-bold">working with us</span>
                    </h2>
                </motion.div>

                {/* Main Content: Rating Box + Testimonial Carousel */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                    {/* Left Side: Rating Box */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-1"
                    >
                        <div className="bg-gradient-to-br from-white/5 to-white/10 border border-white/20 rounded-3xl p-6 lg:p-8 text-center h-[400px] lg:h-[380px] flex flex-col justify-center">
                            {/* Rating Number */}
                            <div className="mb-3">
                                <RatingCounter targetRating={4.9} delay={0.2} />
                            </div>

                            {/* Star Rating */}
                            <div className="mb-3 flex justify-center">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, index) => (
                                        <Star
                                            key={index}
                                            className={`w-6 h-6 ${index < 5
                                                ? "fill-primary text-primary"
                                                : "fill-none text-gray-600"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Review Count */}
                            <p className="text-gray-400 text-base mb-4">
                                (40+ Reviews)
                            </p>

                            {/* Tagline */}
                            <p className="text-white text-lg font-medium leading-relaxed font-normal">
                                Customer experiences that <span className="text-primary font-bold">speak for themselves</span>
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Side: Testimonial Carousel */}
                    <div className="lg:col-span-2 relative">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            {/* Carousel Container */}
                            <div className="relative h-[400px] lg:h-[380px]">
                                <AnimatePresence initial={false} custom={direction}>
                                    <motion.div
                                        key={currentIndex}
                                        custom={direction}
                                        variants={slideVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{
                                            x: { type: "spring", stiffness: 300, damping: 30 },
                                            opacity: { duration: 0.2 }
                                        }}
                                        className="absolute w-full"
                                    >
                                        <div className="p-6 lg:p-8">
                                            {/* Company Logo + Name */}
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-white/10 border border-primary/30 rounded-2xl flex items-center justify-center">
                                                    <span className="text-primary text-lg font-bold">
                                                        {testimonials[currentIndex].companyLogo}
                                                    </span>
                                                </div>
                                                <h3 className="text-white text-lg font-bold">
                                                    {testimonials[currentIndex].company}
                                                </h3>
                                            </div>

                                            {/* Star Rating from Client */}
                                            <div className="mb-4">
                                                <StarRating rating={testimonials[currentIndex].rating} />
                                            </div>

                                            {/* Review Text */}
                                            <p className="text-white text-xl md:text-2xl font-normal mb-6 leading-relaxed">
                                                &quot;{testimonials[currentIndex].content}&quot;
                                            </p>

                                            {/* Reviewer Details + Navigation */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    {/* Profile Photo */}
                                                    <div className={`w-14 h-14 bg-gradient-to-br ${testimonials[currentIndex].photo} rounded-full border-2 border-primary/30`}></div>

                                                    {/* Name & Designation */}
                                                    <div>
                                                        <h4 className="text-white text-base font-bold">
                                                            {testimonials[currentIndex].name}
                                                        </h4>
                                                        <p className="text-gray-400 text-sm">
                                                            {testimonials[currentIndex].designation}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Navigation Arrows - Inline with Name */}
                                                <div className="flex gap-3">
                                                    <motion.button
                                                        onClick={handlePrev}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        animate={{
                                                            x: [-3, 0, -3],
                                                        }}
                                                        transition={{
                                                            x: {
                                                                repeat: Infinity,
                                                                duration: 2,
                                                                ease: "easeInOut"
                                                            }
                                                        }}
                                                        className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/50 rounded-xl p-3 transition-all duration-300 w-12 h-12 flex items-center justify-center"
                                                    >
                                                        <ArrowLeft className="w-5 h-5 text-primary" />
                                                    </motion.button>
                                                    <motion.button
                                                        onClick={handleNext}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        animate={{
                                                            x: [0, 3, 0],
                                                        }}
                                                        transition={{
                                                            x: {
                                                                repeat: Infinity,
                                                                duration: 2,
                                                                ease: "easeInOut"
                                                            }
                                                        }}
                                                        className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/50 rounded-xl p-3 transition-all duration-300 w-12 h-12 flex items-center justify-center"
                                                    >
                                                        <ArrowRight className="w-5 h-5 text-primary" />
                                                    </motion.button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
