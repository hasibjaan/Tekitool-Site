"use client";
import Link from "next/link";
import { FiTwitter, FiLinkedin, FiGithub, FiInstagram } from "react-icons/fi";

const Footer = () => {
    return (
        <footer className="bg-black pt-20 pb-10 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div>
                        <Link href="/" className="text-2xl font-bold text-white mb-4 block">
                            Teki<span className="text-primary">Tool</span>
                        </Link>
                        <p className="text-gray-400 mb-6 font-normal">
                            Innovating at the intersection of art, design, and technology. We build digital solutions for the future.
                        </p>
                        <div className="flex space-x-4">
                            {[FiTwitter, FiLinkedin, FiGithub, FiInstagram].map((Icon, i) => (
                                <a key={i} href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Services</h4>
                        <ul className="space-y-4">
                            {["Custom Branding", "Website Design", "Digital Marketing", "Strategy Consulting"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-4">
                            {["About Us", "Portfolio", "Careers", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Newsletter</h4>
                        <p className="text-gray-400 mb-4 font-normal">Subscribe to our newsletter for the latest updates.</p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors duration-300"
                            />
                            <button className="bg-primary text-black font-bold py-2 rounded-lg hover:bg-white hover:text-black transition-all duration-300">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} TekiTool. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors duration-300">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors duration-300">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
