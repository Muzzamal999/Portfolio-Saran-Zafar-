import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

export default function HomeStatsCards() {
  return (
    <section id="stats" className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch max-w-5xl mx-auto">

          
          {/* Left Square Card */}
          <Card className="rounded-2xl border-2 border-gray-300 shadow-sm bg-white hover:-translate-y-1 transition-transform duration-300 h-64 flex flex-col justify-center">
            <CardContent className="p-8 flex flex-col items-center text-center h-full">
              <div className="text-4xl font-bold text-black mb-4 flex items-baseline gap-1">
                2
                <span className="text-xl font-normal">+</span>
              </div>

              <div className="text-lg font-bold text-gray-900 mb-6">Services</div>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>Years Experience</li>
                
              </ul>
            </CardContent>
          </Card>

          {/* Center Rectangle Card */}
          <Card className="lg:col-span-2 rounded-3xl border-2 border-gray-300 shadow-sm bg-white hover:-translate-y-2 transition-transform duration-300 h-64 col-span-1 lg:col-span-2 relative group">
            <CardContent className="p-8 h-full flex flex-col justify-between">
                <div className="absolute top-4 right-4 opacity-100 group-hover:opacity-100 transition-all duration-300">
                <a href="/services" className="w-10 h-10 rounded-full bg-black shadow-lg flex items-center justify-center border hover:shadow-black/50 hover:scale-105 transition-all duration-200">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold text-black mb-4">Mobile App Development</h3>
                <ul className="space-y-2 mb-6">
                  <li className="text-sm text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0" />
                    Web Development ------------------ Custom Coding
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0" />
                    Mobile App Development ----------------- React Native
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0" />
                    Web Development ----------------------- WordPress
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Right Square Card */}
          <Card className="rounded-2xl border-2 border-gray-300 shadow-sm bg-white hover:-translate-y-1 transition-transform duration-300 h-64 flex flex-col justify-center">
            <CardContent className="p-8 flex flex-col items-center text-center h-full">
              <div className="text-4xl font-bold text-black mb-4 flex items-baseline gap-1">
                28
                <span className="text-xl font-normal">+</span>
              </div>

              <div className="text-lg font-bold text-gray-900 mb-2">Clients Worldwide</div>
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

