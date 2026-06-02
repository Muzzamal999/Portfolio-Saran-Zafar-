 import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

const faqs = [
  {
    q: "How many years of experience do you have as a software engineer?",
    a: "I have over 2+ years of hands-on experience working as a full-stack software engineer. During this time, I’ve built web, mobile, and desktop applications, working across different technologies and project requirements. My experience includes developing production-ready systems, integrating APIs, and delivering solutions that are reliable and scalable in real-world environments."
  },
  {
    q: "How do we get started on a project?",
    a: "Getting started is simple. You can reach out through the contact form with details about your idea or requirements. Once I understand your goals, we can discuss scope, timelines, and the best technical approach to move forward confidently."
  },
  {
    q: "What type of projects do you usually work on?",
    a: "I work on a wide range of projects including custom websites, mobile applications, desktop software, and backend systems. These projects vary from personal portfolios and business websites to internal tools, e-commerce platforms, and complete application solutions tailored to specific business needs."
  },
  {
    q: "Which technologies do you specialize in?",
    a: " I specialize in modern web and application development technologies, focusing on clean architecture and maintainable code. My work involves full-stack development, RESTful APIs, SQL and NoSQL databases, and cross-platform application development to ensure performance, scalability, and long-term reliability."
  },
  {
    q: "Do you work with clients remotely?",
    a: "Yes, I work remotely with clients from different locations. Clear communication, regular updates, and well-defined workflows allow me to collaborate effectively regardless of location. Remote work enables flexibility while maintaining the same level of professionalism and delivery quality.."
  },
  {
    q: "Can you build custom solutions instead of templates?",
    a: "Absolutely. I specialize in custom-built solutions designed specifically around project requirements. Custom development allows better performance, scalability, and flexibility compared to generic templates, ensuring the final product aligns closely with business goals and future growth."
  },
  {
    q: "Do you provide support after project delivery?",
    a: "Yes, I offer post-delivery support to ensure everything runs smoothly after launch. This may include bug fixes, performance improvements, minor updates, or guidance on maintaining and scaling the system as requirements evolve."
  }
];

export default function Contact() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">

        {/* HEADING */}
        <h1 className="text-4xl font-bold text-center mb-6">
          Contact
        </h1>

        <p className="text-center text-gray-600 mb-10">
           Have a project in mind or need help with web, mobile, or WordPress development? Share a few details and I’ll get back to you as soon as possible to discuss how we can move forward.
        </p>

        {/* FORM CARD */}
        <Card className="rounded-2xl shadow-md mb-10">
          <CardContent className="p-6 flex flex-col gap-4">

            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded-lg w-full"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded-lg w-full"
            />

            <textarea
              placeholder="Your Message"
              className="border p-3 rounded-lg w-full h-32"
            />

            {/* BLACK BUTTON */}
            <div className="flex justify-end">
              <button className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
                Submit
              </button>
            </div>

          </CardContent>
        </Card>

        {/* FAQ BELOW FORM */}
        <div className="flex flex-col gap-4">

          {faqs.map((item, index) => (
            <div
              key={index}
              className="border rounded-xl p-4 cursor-pointer hover:shadow transition"
              onClick={() => toggle(index)}
            >

              {/* QUESTION */}
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">
                  {item.q}
                </h3>

                <ChevronRight
                  className={`transition-transform ${
                    openIndex === index ? "rotate-90" : ""
                  }`}
                />
              </div>

              {/* ANSWER */}
              {openIndex === index && (
                <p className="text-gray-600 mt-3 text-sm">
                  {item.a}
                </p>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}