import { ArrowUp } from "lucide-react";

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-14 border-t border-gray-100 bg-white relative">

      <div className="container mx-auto max-w-6xl px-4">

        {/* ROW 1 - HEADING */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Recent Posts
        </h1>

        {/* ROW 2 - POSTS */}
        <div className="flex flex-col items-start gap-4 mb-12 text-gray-700">

          <p className="hover:text-black cursor-pointer transition">
            WordPress Website Development Services | Custom & SEO-Optimized Sites
          </p>

          <p className="hover:text-black cursor-pointer transition">
            Website Developer in Kotli AJK | Professional Web Development Services
          </p>

        </div>

        {/* ROW 3 - NAME */}
        <h1 className="text-xl md:text-2xl font-bold text-center mb-6">
          SaranZafar
        </h1>

        {/* ROW 4 - COPYRIGHT */}
        <p className="text-gray-500 text-sm text-center mb-4">
          © 2026 All rights reserved | Made with ❤️ in Kashmir
        </p>

      </div>

      {/* SCROLL TO TOP BUTTON (BOTTOM RIGHT) */}
      <button
        onClick={scrollToTop}
        className="absolute bottom-6 right-6 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition shadow-lg"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

    </footer>
  );
}