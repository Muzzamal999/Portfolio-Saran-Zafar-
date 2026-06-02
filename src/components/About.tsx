import { Button } from "@/components/ui/button";
import SocialMedia from "./SocialMedia";
import { Globe, Flag } from "lucide-react";
import HomeStatsCards from "./HomeStatsCards";
import { useLocation } from "wouter";

export default function About() {
  const [, setLocation] = useLocation();
  return (
    <section id="about" className="py-16">
      <div className="container mx-auto max-w-6xl px-4">

        {/* TOP HEADING */}
        <h2 className="text-4xl font-bold text-center text-black mb-12">
          About Me
        </h2>

        {/* FULL WIDTH CARD */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-100 mb-10 text-center">

          {/* PROFILE IMAGE */}
          <div className="flex justify-center mb-6">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md bg-gray-200">
              <img
                src="https://picsum.photos/seed/saran/200/200"
                alt="profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* NAME + GLOBE ICON */}
          <h3 className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-bold text-black mb-4">
            I'm Saran Zafar, a software engineer
            <Globe className="w-6 h-6 text-blue-500" />
          </h3>

          {/* LOCATION + RED FLAG */}
          <h4 className="flex items-center justify-center gap-2 text-xl font-bold text-black mb-4">
            based <Flag className="w-5 h-5 text-red-500" />in Kashmir.
          </h4>

          {/* DESCRIPTION */}
          <p className="text-gray-500 text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
            Software engineer with experience building scalable backend systems and modern web applications using TypeScript and JavaScript. I focus on backend development with NestJS, API design, and service-oriented architectures, alongside frontend work with Next.js and React. Experienced in working with relational and non-relational databases, as well as platform services like Firebase and Supabase.
          </p>

        </div>

        {/* TWO CARDS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* EXPERIENCE */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-black mb-6">Experience</h3>

            <div className="mb-6">
              <div className="text-sm text-gray-500">2024 - present</div>
              <div className="font-semibold text-black">
                Full Stack Developer
              </div>
              <div className="text-gray-500 text-sm">
                Logicexer Pvt Ltd, PK
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-500">
                June 2024 - Aug 2024
              </div>
              <div className="font-semibold text-black">
                Internship
              </div>
              <div className="text-gray-500 text-sm">
                Logicexer Pvt Ltd, PK
              </div>
            </div>
          </div>

          {/* EDUCATION */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-black mb-6">Education</h3>

            <div className="mb-6">
              <div className="text-sm text-gray-500">2021 - 2025</div>
              <div className="font-semibold text-black">
                Bachelor's in Software Engineering
              </div>
              <div className="text-gray-500 text-sm">
                University of Kotli, AJK
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-500">2019 - 2021</div>
              <div className="font-semibold text-black">
                Intermediate in Computer Science
              </div>
              <div className="text-gray-500 text-sm">
                Chinar College, AJK
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* STATS */}
      <HomeStatsCards />

      {/* CTA CARD */}
      <div className="container mx-auto max-w-6xl px-4 mt-10">
        <div className="bg-white rounded-3xl p-10 md:p-14 flex flex-col items-center text-center text-black shadow-xl border border-gray-200 hover:border-gray-400 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer">
          <div className="text-5xl mb-6">🖐</div>
          <h1 className="text-3xl md:text-4xl font-bold mb-8">
            Have a Project in Mind? Let's Build It.
          </h1>
          <Button onClick={() => setLocation("/contact")} className="rounded-full bg-black text-white hover:bg-gray-800 px-8 py-6 text-lg font-semibold">
            Let's Talk
          </Button>
        </div>
      </div>

      {/* SOCIAL */}
      <div className="mt-10">
        <SocialMedia />
      </div>
    </section>
  );
}
