import Header from "@/sections/Header";
import { HeroSection } from "@/sections/HeroSection";
import ContactSection from "../sections/ContactSection";
import Footer from "@/sections/Footer";
import InteractionSection from "@/sections/InteractionSection";
import VehicalSection from "@/sections/SecondSection";

export default function Home() {
  return (
    <div>
      <main className="mt-0">
        <Header />
        <HeroSection />
        <InteractionSection/>
        <ContactSection />
        <Footer />
      
      </main>
    </div>
  );
}
