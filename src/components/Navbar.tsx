import { Link } from "wouter";
import { Dispatch, SetStateAction } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface NavbarProps {
  activeSection: string;
  setActiveSection: Dispatch<SetStateAction<string>>;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [, navigate] = useLocation();
  const tabPaths: Record<string, string> = {
    home: '/',
    about: '/about',
    projects: '/projects',
    services: '/services',
    blog: '/blog',
    contact: '/contact'
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <div className="font-mono font-black text-xl md:text-2xl cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="text-gray-400">{"</>"}</span> SaranZafar.
        </div>

        <div className="hidden md:flex items-center gap-2">
          {["Home", "About", "Projects", "Services", "Blog", "Contact"].map((item) => {
            const sectionId = item.toLowerCase();
            const isActive = activeSection === sectionId;
            return (
              <button
                key={item}
                onClick={() => {
                  const tabPath = tabPaths[sectionId as keyof typeof tabPaths] || `/${sectionId}`;
                  navigate(tabPath);
                  scrollTo(sectionId);
                  setActiveSection(sectionId);
                }}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all border shadow-sm ${
                  isActive
                    ? "bg-black text-white shadow-md ring-2 ring-black/20 border-black"
                    : "border-gray-200 text-gray-600 hover:bg-black hover:text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div>
          <Button className="rounded-full bg-[#1a1a1a] text-white hover:bg-black px-6">
            Resume
          </Button>
        </div>
      </div>
    </nav>
  );
}

