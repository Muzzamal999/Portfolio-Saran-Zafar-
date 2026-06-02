import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Handshake } from "lucide-react";

const testimonialsData = [
  {
    id: 1,
    name: "Ayaz Naseeb",
    role: "Software Engineer",
    content: "Saran delivered a high-quality website that exceeded our expectations. Professional, timely, and excellent communication throughout the project.",
    rating: 5,
    avatar: "A"
  },
  {
    id: 2,
    name: "Sarah Khan",
    role: "CEO @ TechStartup",
    content: "Outstanding React Native app development. The app performs flawlessly across platforms. Highly recommended for mobile development.",
    rating: 5,
    avatar: "S"
  },
  {
    id: 3,
    name: "John Doe",
    role: "Founder @ Ecommerce",
    content: "Custom WordPress site built with modern speed optimizations and security. Perfect for our business needs.",
    rating: 5,
    avatar: "J"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(2); // Start with John Doe

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex gap-8 items-start">
          {/* Taller horizontal testimonial card - first */}
          <Card className="flex-1 shadow-2xl bg-white border border-gray-200">
            <CardContent className="p-8">
              <div className="flex gap-4 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-6 h-6 ${i < currentTestimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                ))}
              </div>
              <p className="text-xl font-light italic text-gray-800 leading-relaxed mb-6">
                "{currentTestimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-black to-gray-800 rounded-2xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0">
                  {currentTestimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-2xl text-black">
                    {currentTestimonial.name}
                  </h4>
                  <p className="text-gray-500 text-lg">
                    {currentTestimonial.role}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tall square contact card - second */}
          <Card className="w-80 h-[480px] shadow-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-white flex flex-col justify-center">
            <CardContent className="p-8 text-center flex-1 flex flex-col justify-center">
              <Handshake className="w-16 h-16 mx-auto text-black mb-6" />
              <h3 className="text-xl font-bold text-black mb-6">
                Have a project in mind?
              </h3>
   <a href="mailto:saran.development@gmail.com" className="inline-flex items-center justify-center max-w-full bg-black text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-gray-800 transition-all text-center break-all">
  saran.development@gmail.com
</a>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

