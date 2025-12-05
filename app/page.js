import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceBanner from "@/components/ServiceBanner";
import Agency from "@/components/Agency";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0e27] text-white selection:bg-primary selection:text-black">
      <Navbar />
      <Hero />
      <ServiceBanner />
      <Agency />
      <Services />
      <Portfolio />
      <Stats />
      <Testimonials />
      <Footer />
    </main>
  );
}
