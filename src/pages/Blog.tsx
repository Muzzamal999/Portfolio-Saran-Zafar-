import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Blog() {
  const [activeSection, setActiveSection] = useState("blog");

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="container mx-auto max-w-6xl px-4 py-20">


        {/* HEADING */}
        <h1 className="text-4xl md:text-5xl font-bold mb-12">
          Full Stack Development Articles & Guides
        </h1>

        {/* FEATURED BLOG CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">

          {/* CARD 1 */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition">

            {/* IMAGE */}
            <img
              src="https://picsum.photos/seed/wordpress/600/400"
              alt="blog"
              className="w-full h-56 object-cover"
            />

            <div className="p-6">
              <p className="text-sm text-gray-500 mb-2">
                saran.development@gmail.com • January 23, 2026
              </p>

              <h2 className="text-xl font-bold mb-3">
                WordPress Website Development Services | Custom & SEO-Optimized Sites
              </h2>

              <p className="text-gray-600 mb-4">
                A professional WordPress website is more than just an online presence — it’s a business tool. Whether you’re a small business, service provider, or organization, your website should be fast, secure, easy to manage, and optimized for search engines.
              </p>

              <button className="text-black font-semibold hover:underline">
                Continue Reading →
              </button>

              <div className="mt-4 text-sm text-gray-500">
                saranzafar • Website Development
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition">

            <img
              src="https://picsum.photos/seed/webdev/600/400"
              alt="blog"
              className="w-full h-56 object-cover"
            />

            <div className="p-6">
              <p className="text-sm text-gray-500 mb-2">
                saran.development@gmail.com • January 8, 2024
              </p>

              <h2 className="text-xl font-bold mb-3">
                Website Developer in Kotli AJK | Professional Web Development Services
              </h2>

              <p className="text-gray-600 mb-4">
                Need a reliable website developer in Kotli AJK? I design fast, responsive, and SEO-optimized websites for businesses across Azad Jammu & Kashmir.
              </p>

              <button className="text-black font-semibold hover:underline">
                Continue Reading →
              </button>

              <div className="mt-4 text-sm text-gray-500">
                saranzafar • Website Development
              </div>
            </div>
          </div>

        </div>

        {/* SIDEBAR / EXTRA SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* SEARCH */}
          <div className="bg-gray-50 p-6 rounded-2xl border">
            <h3 className="font-bold mb-4">Search</h3>
            <input
              type="text"
              placeholder="Enter keyword..."
              className="w-full border rounded-lg px-3 py-2 mb-3"
            />
            <button className="w-full bg-black text-white py-2 rounded-lg">
              Search
            </button>
          </div>

          {/* CATEGORIES */}
          <div className="bg-gray-50 p-6 rounded-2xl border">
            <h3 className="font-bold mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-600">
              <li>Website Development</li>
              <li>Wordpress</li>
            </ul>
          </div>

          {/* LATEST POSTS */}
          <div className="bg-gray-50 p-6 rounded-2xl border">
            <h3 className="font-bold mb-4">Latest Posts</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>
                WordPress Website Development Services | Custom & SEO-Optimized Sites
              </li>
              <li>
                Website Developer in Kotli AJK | Professional Web Development Services
              </li>
            </ul>
          </div>

          {/* TAGS */}
          <div className="bg-gray-50 p-6 rounded-2xl border">
            <h3 className="font-bold mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2 text-sm">
              {[
                "Business",
                "WordPress",
                "Custom Dev",
                "SEO",
                "Web Dev",
                "Kotli AJK",
                "Developer",
                "Website Design",
              ].map((tag, index) => (
                <span
                  key={index}
                  className="bg-white border px-3 py-1 rounded-full text-gray-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}