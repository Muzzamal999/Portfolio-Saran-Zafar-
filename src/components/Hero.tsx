import { motion } from "framer-motion";
import { Code2, MapPin, Terminal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const techSkills = [
  "RabbitMQ", "Git/Github", "Nest.js", "React.js", "TypeScript", 
  "Node.js", "PostgreSQL", "Docker", "WordPress", "Next.js"
];

export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-12">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-15">
          {/* Left Card: Profile */}
          <Card className="col-span-1 md:col-span-4 rounded-2xl border-gray-100 shadow-sm overflow-hidden bg-white hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-6 flex flex-col items-center text-center h-full justify-center space-y-6">
              <div className="relative w-64 h-64 rounded-xl overflow-hidden border-4 border-gray-50 shadow-sm">
                <img
                  src="https://picsum.photos/seed/saran/400/400"
                  alt="Saran Zafar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-black mb-1">Saran Zafar <span className="text-gray-400 font-mono text-lg">{"</>"}</span></h1>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <div className="flex items-center gap-1.5 bg-black text-white px-3 py-1.5 rounded-full text-xs font-medium shadow-sm ring-1 ring-black/10">
                  <Code2 className="w-3.5 h-3.5" />
                  Software Eng.
                </div>
                <div className="flex items-center gap-1.5 bg-black text-white px-3 py-1.5 rounded-full text-xs font-medium shadow-sm ring-1 ring-black/10">
                  <Terminal className="w-3.5 h-3.5" />
                  Developer
                </div>
                <div className="flex items-center gap-1.5 bg-black text-white px-3 py-1.5 rounded-full text-xs font-medium shadow-sm ring-1 ring-black/10">
                  <MapPin className="w-3.5 h-3.5" />
                  Based in Kashmir, PK
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right Card: Bio */}
          <Card className="col-span-1 md:col-span-8 rounded-2xl border-gray-100 shadow-sm bg-white hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-8 md:p-12 flex flex-col justify-center h-full">
              <h2 className="text-2xl md:text-4xl leading-tight font-medium text-gray-400 mb-6">
                <span className="font-bold text-black">Software engineer experienced in</span> building scalable systems and modern web applications using TypeScript and JavaScript.
              </h2>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-3xl">
                I focus on backend development with NestJS, API design, and service-oriented architecture, alongside platforms like WordPress and frontend work with Next.js and React.
              </p>
              {/* Marquee */}
              <div className="mt-6 overflow-hidden relative w-full bg-white py-4 flex items-center">
                <div className="absolute left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
                <div className="absolute right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
                
                <div className="flex whitespace-nowrap animate-marquee w-max">
                  {[...techSkills, ...techSkills, ...techSkills].map((skill, index) => (
                    <span 
                      key={index}
                      className="mx-3 px-5 py-2 bg-[#1a1a1a] text-white rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

