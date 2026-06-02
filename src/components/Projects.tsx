import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  "All",
  "Business Systems",
  "Marketplace Platform",
  "SaaS Platform",
  "WordPress",
];

const projects = [
  // SaaS
  {
    title: "Multi-Tenant LMS",
    category: "SaaS Platform",
    image: "https://picsum.photos/seed/lms/600/400",
    description: "Scalable LMS system for multiple tenants.",
    images: [
      "https://picsum.photos/seed/lms/600/400",
      "https://picsum.photos/seed/elearning/600/400",
      "https://picsum.photos/seed/course/600/400",
    ],
  },
  {
    title: "SaaS CRM System",
    category: "SaaS Platform",
    image: "https://picsum.photos/seed/crm/600/400",
    description: "CRM system for business automation.",
    images: [
      "https://picsum.photos/seed/crm/600/400",
      "https://picsum.photos/seed/salespipeline/600/400",
    ],
  },

  // Business Systems
  {
    title: "Business Management App",
    category: "Business Systems",
    image: "https://picsum.photos/seed/businessmgmt/600/400",
    description: "Offline-first business solution.",
    images: [
      "https://picsum.photos/seed/businessmgmt/600/400",
      "https://picsum.photos/seed/companydashboard/600/400",
    ],
  },
  {
    title: "Inventory System",
    category: "Business Systems",
    image: "https://picsum.photos/seed/inventory/600/400",
    description: "Stock and inventory tracking system.",
    images: [
      "https://picsum.photos/seed/inventory/600/400",
    ],
  },

  // Marketplace
  {
    title: "E-Commerce Platform",
    category: "Marketplace Platform",
    image: "https://picsum.photos/seed/ecommerce/600/400",
    description: "Multi-vendor e-commerce system.",
    images: [
      "https://picsum.photos/seed/ecommerce/600/400",
      "https://picsum.photos/seed/shopping/600/400",
    ],
  },
  {
    title: "Service Marketplace",
    category: "Marketplace Platform",
    image: "https://picsum.photos/seed/freelancer/600/400",
    description: "Freelancer marketplace system.",
    images: [
      "https://picsum.photos/seed/freelancer/600/400",
    ],
  },

  // WordPress
  {
    title: "Business WordPress Website",
    category: "WordPress",
    image: "https://picsum.photos/seed/wordpressbiz/600/400",
    description: "SEO optimized WordPress business site.",
    images: [
      "https://picsum.photos/seed/wordpressbiz/600/400",
    ],
  },
  {
    title: "Portfolio WordPress Site",
    category: "WordPress",
    image: "https://picsum.photos/seed/portfolio/600/400",
    description: "Personal portfolio built in WordPress.",
    images: [
      "https://picsum.photos/seed/portfolio/600/400",
    ],
  },
  {
    title: "Ecommerce WordPress Store",
    category: "WordPress",
    image: "https://picsum.photos/seed/woocommerc/600/400",
    description: "WooCommerce online store.",
    images: [
      "https://picsum.photos/seed/woocommerc/600/400",
    ],
  },
];

interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
  images: string[];
}

interface ProjectsProps {
  limit?: number;
  showHeading?: boolean;
  showFilters?: boolean;
}

export default function Projects({ limit, showHeading = true, showFilters = true }: ProjectsProps) {
  const [active, setActive] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  const displayProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="py-16 bg-gray-50/50 rounded-3xl mx-4 mb-16">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 lg:px-20">

        {showHeading && (
          <>
            {/* HEADING */}
            <h2 className="text-4xl font-bold text-center mb-10">
              Projects
            </h2>
          </>
        )}

        {showFilters && (
          <>
            {/* FILTER BUTTONS */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-6 py-2 rounded-full border transition 
                    ${
                      active === cat
                        ? "bg-black text-white"
                        : "bg-white text-black hover:bg-black hover:text-white"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </>
        )}

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayProjects.map((project, index) => (
            <Card
              key={index}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer overflow-hidden group hover:shadow-lg transition"
            >
              <CardContent className="p-0">

                {/* IMAGE */}
                <div className="relative h-56 md:h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />

                  {/* ARROW */}
                  <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow group-hover:bg-black group-hover:text-white transition">
                    <ArrowUpRight />
                  </div>
                </div>

                {/* TEXT */}
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-1">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {project.category}
                  </p>
                </div>

              </CardContent>
            </Card>
          ))}
        </div>

        {/* MODAL */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

            <div className="bg-white rounded-2xl p-6 max-w-3xl w-full relative">

              {/* CLOSE */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-black text-xl"
              >
                ✕
              </button>

              <h2 className="text-2xl font-bold mb-4">
                {selectedProject.title}
              </h2>

              <p className="text-gray-600 mb-6">
                {selectedProject.description}
              </p>

              {/* IMAGES */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {selectedProject.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                ))}
              </div>

              {/* EXTRA */}
              <div className="mt-6 text-sm text-gray-500">
                <p>Technologies: React, Node.js, MongoDB</p>
                <p>Category: {selectedProject.category}</p>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
