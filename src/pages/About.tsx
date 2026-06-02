import { useState } from "react";
import Navbar from "@/components/Navbar";
import HomeStatsCards from "@/components/HomeStatsCards";
import Footer from "@/components/Footer";
import AboutSection from "@/components/About";

export default function About() {
  const [activeSection, setActiveSection] = useState("about");

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main>
        
        <AboutSection />
      
      </main>
      <Footer />
    </div>
  );
}

