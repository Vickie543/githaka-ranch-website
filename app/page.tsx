import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LivestockSection from "@/components/LivestockSection";
import NationwideDelivery from "@/components/NationwideDelivery";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import FarmVisit from "@/components/FarmVisit";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LivestockSection />
      <NationwideDelivery />
      <WhyChooseUs />
      <AboutSection />
      <FarmVisit />
      <Gallery />
      <Testimonials />
      <FAQ />
      <ContactSection />
      <Footer />
    </main>
  );
}
