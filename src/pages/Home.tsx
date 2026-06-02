import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HomeStatsCards from "@/components/HomeStatsCards";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import SocialMedia from "@/components/SocialMedia";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main>
        <Hero />
        <HomeStatsCards />
        <Projects limit={3} showHeading={false} showFilters={false} />

        <Testimonials />

        <SocialMedia />
      </main>
      <Footer />
    </div>
  );
}

