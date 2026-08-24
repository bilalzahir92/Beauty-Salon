import Navbar from "@/components/Navbar";
import SplashScreen from "@/components/SplashScreen";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Bridal from "@/components/Bridal";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import OpeningHours from "@/components/OpeningHours";
import AppointmentCTA from "@/components/AppointmentCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { MotionConfig } from "framer-motion";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <SplashScreen />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Experience />
        <Bridal />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <OpeningHours />
        <AppointmentCTA />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </MotionConfig>
  );
}
