import React, { useState } from 'react';
import { Link } from 'wouter';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const services = [
  {
    title: 'Custom Website Development',
    description: 'I build fast, secure, and scalable websites using modern custom code tailored to your exact requirements. Every solution is optimized for performance, maintainability, and long-term growth.',
    features: ['HTML, CSS, JavaScript', 'React, Next.js', 'Node.js, NestJS', 'RESTful APIs', 'SQL & NoSQL Databases'],
  },
  {
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications built with React Native for smooth performance and native-like user experience. Designed to scale and perform reliably in real-world usage.',
    features: ['Android app development', 'API integration', 'Performance optimization', 'Scalable architecture', 'Production-ready builds'],
  },
  {
    title: 'Desktop Application Development',
    description: 'Modern desktop applications built using Electron for Windows, macOS, and Linux. Ideal for internal tools, business software, and cross-platform desktop solutions.',
    features: ['Cross-platform support', 'Secure local data handling', 'API-based architecture', 'Maintainable codebase', 'Production deployment'],
  },
  {
    title: 'WordPress Website Development',
    description: 'Custom WordPress websites built for speed, security, and easy content management. Ideal for business websites, portfolios, and custom functionality.',
    features: ['Modern Design', 'Payment integration', 'Bug Fixes', 'Secure configurations', 'SEO-friendly structure'],
  },
  {
    title: 'Shopify Store Development',
    description: 'Professional Shopify stores designed for conversion, performance, and scalability. From setup to customization, everything is built to support business growth.',
    features: ['Store setup & customization', 'Theme customization', 'Bug Fixes', 'Payment & shipping setup', 'Performance optimization'],
  },
  {
    title: 'Hosting & Domain Discounts',
    description: 'Get exclusive discounts on hosting and domains through my recommended hosting partner. Reliable infrastructure for launching and scaling your projects efficiently.',
    features: ['Referral link', 'Discounted hosting plans', 'Easy WordPress & app setup', 'Trusted hosting provider', 'Free SSL certificates'],
  },
];

export default function Services() {
  const [activeSection, setActiveSection] = useState("services");

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main>
        {/* Header Section */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-black to-gray-800 bg-clip-text text-transparent mb-6">
                Services
              </h1>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed">
              I provide end-to-end software development services, delivering reliable web, mobile, and desktop solutions tailored to real business needs. From custom-coded websites to scalable applications and e-commerce platforms, each project is built with a focus on performance, maintainability, and long-term value.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-12">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card
                  key={index}
                  className="rounded-2xl border-gray-100 shadow-sm bg-white hover:-translate-y-1 transition-transform duration-300"
                >
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-black mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2">
                      {service.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="flex items-center text-sm text-gray-500"
                        >
                          <span className="w-2 h-2 bg-black rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto max-w-6xl px-4">
            <Card className="rounded-2xl border-gray-100 shadow-sm bg-gradient-to-br from-blue-50 to-indigo-50 max-w-2xl  mx-auto">
              <CardContent className="p-12 text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Have an interesting idea you'd like help with?
                </h3>

                <Link href="/contact">
                  <Button className="w-full bg-black text-white hover:bg-gray-800 rounded-xl px-8 py-6 text-lg font-semibold">
                    Let's Talk
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}