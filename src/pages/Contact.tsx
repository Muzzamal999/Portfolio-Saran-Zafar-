import React, { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/Contact";

export default function Contact() {
  const [activeSection, setActiveSection] = useState("contact");

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

