import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsSection from "@/components/Projects";

export default function Projects() {
  const [activeSection, setActiveSection] = useState("projects");

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main>
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}

