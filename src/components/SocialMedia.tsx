import { Github, Linkedin, Instagram, Gitlab } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function SocialMedia() {
  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/saranzafar" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/saranzafar" },
    { icon: Instagram, label: "Instagram", href: "https://instagram.com/saranzafar" },
    { icon: Gitlab, label: "GitLab", href: "https://gitlab.com/saranzafar" },
  ];

  return (
    <div className="max-w-6xl mx-auto flex gap-6 justify-center py-20 px-4">
      {socials.map((social, index) => {
        const Icon = social.icon;
        return (
          <Card key={index} className="relative w-80 h-24 border-2 border-gray-200 hover:border-black hover:shadow-2xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-white transition-all duration-500 group cursor-pointer rounded-2xl p-6 bg-white flex-shrink-0 shadow-lg hover:scale-[1.02]">
            <div className="flex items-center h-full group-hover:hidden">
              <Icon className="w-10 h-10 text-gray-800 mr-4 flex-shrink-0" />
              <div>
                <span className="text-xl font-bold text-black block">{social.label}</span>
                <span className="text-sm text-gray-500 block"></span>
              </div>
            </div>
            <div className="flex items-center justify-center h-full hidden group-hover:flex">
              <Icon className="w-12 h-12 text-black mr-4 flex-shrink-0" />
              <div className="text-left">
                <span className="text-2xl font-black text-black">{social.label}</span>
                <span className="text-lg font-semibold text-gray-600 ml-2"></span>
              </div>
            </div>
            <a href={social.href} className="absolute inset-0 z-10" aria-label={social.label} />
          </Card>
        );
      })}
    </div>
  );
}

