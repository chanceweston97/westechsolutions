import { ExternalLink } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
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
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 text-white relative overflow-hidden">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[45vw] h-[45vw] bg-indigo-600/15 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[20%] w-[45vw] h-[45vw] bg-blue-600/15 rounded-full blur-[120px] opacity-20 animate-pulse animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div
        ref={elementRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 scroll-slide-up relative z-10",
          isVisible && "visible"
        )}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center mt-8 sm:mt-12 md:mt-20 text-white text-glow animate-gradient-x">
          Featured Projects
        </h1>
        <p className="text-center text-blue-100 mt-4 text-base sm:text-lg md:text-xl px-4 font-medium">
          Real results from real projects
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group glass-panel p-6 flex flex-col hover:border-blue-500/30 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]"
            >
              <div className={`h-40 w-full rounded-xl bg-white/5 border ${project.color} mb-6 flex items-center justify-center group-hover:bg-white/10 transition-colors`}>
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                   <ExternalLink className="w-6 h-6 text-white/80" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-blue-100 text-sm mb-6 flex-grow font-medium">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-blue-500/10 rounded-full text-xs font-medium text-blue-200 border border-blue-500/20 group-hover:border-blue-500/40 transition-colors">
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
