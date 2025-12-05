"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const projects = [
    {
        title: "Dynamic E-Commerce Platform",
        description: "A state-of-the-art e-commerce solution built for scalability and performance. Featuring real-time inventory management, AI-powered product recommendations, and a seamless checkout process that increased conversion rates by 40%.",
        tech: ["Next.js", "Tailwind CSS", "Stripe", "PostgreSQL"],
        mockupColor: "from-blue-600 to-purple-600",
        fullDescription: "This comprehensive e-commerce platform revolutionizes online shopping with cutting-edge features and seamless user experience. Built with performance and scalability in mind, it handles thousands of concurrent users while maintaining lightning-fast load times.",
        features: [
            "Real-time inventory management across multiple warehouses",
            "AI-powered product recommendations based on user behavior",
            "One-click checkout with multiple payment options",
            "Advanced analytics dashboard for business insights",
            "Multi-currency and multi-language support"
        ],
        results: "40% increase in conversion rates, 60% reduction in cart abandonment, $2M+ in annual revenue",
        images: [
            { color: "from-blue-600 to-purple-600", label: "Homepage" },
            { color: "from-purple-600 to-pink-600", label: "Product Page" },
            { color: "from-blue-500 to-cyan-500", label: "Checkout" },
            { color: "from-indigo-600 to-blue-600", label: "Dashboard" }
        ]
    },
    {
        title: "AI-Powered Analytics Dashboard",
        description: "An intelligent analytics platform that leverages machine learning to provide actionable insights. Features real-time data visualization, predictive analytics, and customizable reporting tools that helped reduce decision-making time by 60%.",
        tech: ["React", "Python", "TensorFlow", "MongoDB"],
        mockupColor: "from-green-600 to-teal-600",
        fullDescription: "Transform raw data into actionable insights with our AI-powered analytics platform. Using advanced machine learning algorithms, this dashboard predicts trends, identifies patterns, and provides recommendations that drive business growth.",
        features: [
            "Real-time data visualization with interactive charts",
            "Predictive analytics using machine learning models",
            "Customizable dashboards and report generation",
            "Automated anomaly detection and alerts",
            "Integration with 50+ data sources"
        ],
        results: "60% faster decision-making, 45% cost reduction in analytics operations, 10,000+ daily active users",
        images: [
            { color: "from-green-600 to-teal-600", label: "Main Dashboard" },
            { color: "from-teal-600 to-cyan-600", label: "Analytics View" },
            { color: "from-emerald-600 to-green-600", label: "Reports" },
            { color: "from-lime-600 to-green-600", label: "Predictions" }
        ]
    },
    {
        title: "Social Media Management Suite",
        description: "A comprehensive social media management platform that streamlines content creation, scheduling, and performance tracking across multiple channels. Increased engagement rates by 85% and saved clients an average of 15 hours per week.",
        tech: ["Vue.js", "Node.js", "Redis", "AWS"],
        mockupColor: "from-pink-600 to-rose-600",
        fullDescription: "Manage all your social media channels from one powerful platform. Schedule posts, track engagement, analyze performance, and collaborate with your team to create compelling content that resonates with your audience.",
        features: [
            "Multi-platform posting to 10+ social networks",
            "Visual content calendar with drag-and-drop scheduling",
            "Advanced analytics and engagement metrics",
            "AI-powered content suggestions and optimal posting times",
            "Team collaboration tools with approval workflows"
        ],
        results: "85% increase in engagement rates, 15 hours saved per week, 500+ active business users",
        images: [
            { color: "from-pink-600 to-rose-600", label: "Dashboard" },
            { color: "from-rose-600 to-red-600", label: "Content Calendar" },
            { color: "from-fuchsia-600 to-pink-600", label: "Analytics" },
            { color: "from-pink-500 to-rose-500", label: "Post Editor" }
        ]
    },
    {
        title: "Real Estate Marketplace",
        description: "A modern real estate platform connecting buyers, sellers, and agents with advanced search filters, virtual tours, and AI-driven property matching. Reduced average time-to-sale by 30% and increased user satisfaction scores to 4.8/5.",
        tech: ["Next.js", "GraphQL", "Prisma", "Mapbox"],
        mockupColor: "from-orange-600 to-yellow-600",
        fullDescription: "Revolutionize the real estate experience with our comprehensive marketplace platform. From property search to virtual tours to closing, we've streamlined every step of the journey for buyers, sellers, and agents.",
        features: [
            "Advanced search with 50+ filters and map integration",
            "360° virtual tours and high-resolution image galleries",
            "AI-powered property matching based on preferences",
            "Integrated mortgage calculator and financial tools",
            "Secure document management and e-signatures"
        ],
        results: "30% faster average time-to-sale, 4.8/5 user satisfaction score, 50,000+ property listings",
        images: [
            { color: "from-orange-600 to-yellow-600", label: "Search Results" },
            { color: "from-yellow-600 to-amber-600", label: "Property Details" },
            { color: "from-amber-600 to-orange-600", label: "Virtual Tour" },
            { color: "from-orange-500 to-yellow-500", label: "Agent Portal" }
        ]
    },
    {
        title: "Health & Fitness Tracker",
        description: "A comprehensive wellness application that combines workout tracking, nutrition monitoring, and personalized coaching. Helped over 50,000 users achieve their fitness goals with a 92% retention rate after 6 months.",
        tech: ["React Native", "Firebase", "TypeScript", "HealthKit"],
        mockupColor: "from-cyan-600 to-blue-600",
        fullDescription: "Transform your health journey with our all-in-one fitness platform. Track workouts, monitor nutrition, get personalized coaching, and connect with a community of like-minded individuals pursuing wellness goals.",
        features: [
            "Comprehensive workout tracking with 500+ exercises",
            "Nutrition logging with barcode scanner and meal planning",
            "Personalized AI coaching based on progress and goals",
            "Integration with wearables and health apps",
            "Social features and community challenges"
        ],
        results: "50,000+ active users, 92% retention rate after 6 months, 4.7/5 app store rating",
        images: [
            { color: "from-cyan-600 to-blue-600", label: "Dashboard" },
            { color: "from-blue-600 to-indigo-600", label: "Workout Tracker" },
            { color: "from-sky-600 to-cyan-600", label: "Nutrition" },
            { color: "from-cyan-500 to-blue-500", label: "Progress" }
        ]
    }
];

const Portfolio = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalImageIndex, setModalImageIndex] = useState(0);

    const handleNext = () => {
        setDirection(1);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    };

    const handlePrev = () => {
        setDirection(-1);
        setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
    };

    const handleModalImageNext = () => {
        setModalImageIndex((prev) => (prev + 1) % projects[currentIndex].images.length);
    };

    const handleModalImagePrev = () => {
        setModalImageIndex((prev) => (prev - 1 + projects[currentIndex].images.length) % projects[currentIndex].images.length);
    };

    const openModal = () => {
        setIsModalOpen(true);
        setModalImageIndex(0);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        document.body.style.overflow = 'unset';
    };

    // Auto-slide functionality
    useEffect(() => {
        if (!isModalOpen) {
            const timer = setInterval(() => {
                handleNext();
            }, 5000);
            return () => clearInterval(timer);
        }
    }, [currentIndex, isModalOpen]);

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

    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset, velocity) => {
        return Math.abs(offset) * velocity;
    };

    return (
        <section id="portfolio" className="py-12 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-1">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-bold tracking-wider uppercase mb-4 block"
                    >
                        <span className="text-primary">* </span><span className="text-white">Our Projects</span>
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-light mb-1 text-white"
                    >
                        Featured Projects
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400"
                    >
                        {currentIndex + 1} / {projects.length}
                    </motion.p>
                </div>

                <div className="relative">
                    {/* Navigation Arrows */}
                    <motion.button
                        onClick={handlePrev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-full p-4 hover:bg-primary/20 transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        animate={{
                            x: [0, -10, 0],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                duration: 1.5,
                                ease: "easeInOut"
                            }
                        }}
                    >
                        <ChevronLeft className="w-6 h-6 text-primary" />
                    </motion.button>

                    <motion.button
                        onClick={handleNext}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-full p-4 hover:bg-primary/20 transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        animate={{
                            x: [0, 10, 0],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                duration: 1.5,
                                ease: "easeInOut"
                            }
                        }}
                    >
                        <ChevronRight className="w-6 h-6 text-primary" />
                    </motion.button>

                    {/* Slider Container */}
                    <div className="relative h-[500px] flex items-center">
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
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={1}
                                onDragEnd={(e, { offset, velocity }) => {
                                    const swipe = swipePower(offset.x, velocity.x);

                                    if (swipe < -swipeConfidenceThreshold) {
                                        handleNext();
                                    } else if (swipe > swipeConfidenceThreshold) {
                                        handlePrev();
                                    }
                                }}
                                className="absolute w-full flex flex-col lg:flex-row items-center gap-8"
                            >
                                {/* Project Image */}
                                <div className="lg:w-1/2 relative">
                                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                                        <div className="absolute inset-0 bg-black/40 z-10"></div>
                                        <div className={`w-full h-full bg-gradient-to-br ${projects[currentIndex].mockupColor} flex items-center justify-center`}>
                                            <span className="text-white text-2xl font-bold opacity-30">
                                                {projects[currentIndex].title}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Project Details */}
                                <div className="lg:w-1/2">
                                    <h3 className="text-3xl font-bold mb-2 text-primary">
                                        {projects[currentIndex].title}
                                    </h3>
                                    <p className="text-gray-400 mb-4 leading-relaxed font-normal">
                                        {projects[currentIndex].description}
                                    </p>

                                    <div className="flex flex-wrap gap-3 mb-4">
                                        {projects[currentIndex].tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 bg-white/5 rounded-full text-sm text-primary border border-primary/20"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <button
                                        onClick={openModal}
                                        className="px-8 py-3 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors duration-300"
                                    >
                                        View Project
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-2 mt-4">
                        {projects.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setDirection(index > currentIndex ? 1 : -1);
                                    setCurrentIndex(index);
                                }}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? "w-8 bg-primary"
                                    : "w-2 bg-white/20 hover:bg-white/40"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
                        onClick={closeModal}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-zinc-900 rounded-3xl border border-white/10 max-w-5xl w-full max-h-[90vh] overflow-y-auto"
                        >
                            {/* Close Button */}
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors duration-300"
                            >
                                <X className="w-6 h-6 text-white" />
                            </button>

                            {/* Image Slider */}
                            <div className="relative h-80 bg-black rounded-t-3xl overflow-hidden">
                                <div className={`w-full h-full bg-gradient-to-br ${projects[currentIndex].images[modalImageIndex].color} flex items-center justify-center`}>
                                    <span className="text-white text-3xl font-bold opacity-20">
                                        {projects[currentIndex].images[modalImageIndex].label}
                                    </span>
                                </div>

                                {/* Image Navigation */}
                                <button
                                    onClick={handleModalImagePrev}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full p-3 transition-colors duration-300"
                                >
                                    <ChevronLeft className="w-5 h-5 text-white" />
                                </button>
                                <button
                                    onClick={handleModalImageNext}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full p-3 transition-colors duration-300"
                                >
                                    <ChevronRight className="w-5 h-5 text-white" />
                                </button>

                                {/* Image Dots */}
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                    {projects[currentIndex].images.map((_, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setModalImageIndex(idx)}
                                            className={`h-2 rounded-full transition-all duration-300 ${idx === modalImageIndex
                                                ? "w-8 bg-primary"
                                                : "w-2 bg-white/40 hover:bg-white/60"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Project Details */}
                            <div className="p-8">
                                <h2 className="text-4xl font-bold text-primary mb-4">
                                    {projects[currentIndex].title}
                                </h2>

                                <p className="text-gray-300 text-lg mb-6 leading-relaxed font-normal">
                                    {projects[currentIndex].fullDescription}
                                </p>

                                {/* Tech Stack */}
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-white mb-3">Technology Stack</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {projects[currentIndex].tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-4 py-2 bg-white/5 rounded-full text-sm text-primary border border-primary/20"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Key Features */}
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-white mb-3">Key Features</h3>
                                    <ul className="space-y-2">
                                        {projects[currentIndex].features.map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-gray-300">
                                                <span className="text-primary mt-1">●</span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Results */}
                                <div className="bg-white/5 border border-primary/20 rounded-2xl p-6">
                                    <h3 className="text-xl font-bold text-primary mb-2">Results & Impact</h3>
                                    <p className="text-gray-300 font-normal">{projects[currentIndex].results}</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Portfolio;
