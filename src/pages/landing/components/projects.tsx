import { ExternalLink, Github } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function Projects() {
  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  const projects = [
    {
      title: "FinTech Dashboard",
      description: "A comprehensive financial analytics dashboard with real-time data visualization.",
      tags: ["React", "TypeScript", "D3.js", "Node.js"],
      color: "border-blue-500/50",
    },
    {
      title: "HealthCare App",
      description: "Secure patient management system with telemedicine capabilities.",
      tags: ["React Native", "Firebase", "WebRTC"],
      color: "border-emerald-500/50",
    },
    {
      title: "E-Commerce Platform",
      description: "Scalable online marketplace with integrated payment processing and inventory management.",
      tags: ["Next.js", "Stripe", "PostgreSQL"],
      color: "border-purple-500/50",
    }
  ];

  return (
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 text-white">
      <div
        ref={elementRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 scroll-slide-up",
          isVisible && "visible"
        )}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 text-white">
          Featured Projects
        </h1>
        <p className="text-center text-gray-300 mt-4 text-base sm:text-lg md:text-xl px-4">
          Real results from real projects
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              <div className={`h-40 w-full rounded-xl bg-white/5 border ${project.color} mb-6 flex items-center justify-center`}>
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                   <ExternalLink className="w-6 h-6 text-white/80" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-gray-300 text-sm mb-6 flex-grow">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-blue-200 border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
