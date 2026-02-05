import { Trophy, Users, Rocket, Heart, Code, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const valuesData = [
  {
    icon: Trophy,
    title: "Excellence",
    description:
      "We strive for excellence in every line of code and every client interaction.",
  },
  {
    icon: Users,
    title: "Client-Focused",
    description:
      "Your success is our success. We work closely with you to achieve your goals.",
  },
  {
    icon: Rocket,
    title: "Innovation",
    description:
      "We stay ahead of the curve with the latest technologies and best practices.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "We love what we do and it shows in the quality of our work.",
  },
  {
    icon: Code,
    title: "Quality Code",
    description:
      "Clean, maintainable, and scalable code is our standard, not an exception.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "We work with clients worldwide, bringing diverse perspectives to every project.",
  },
];

function Values() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[oklch(0.15_0.05_260)] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4 text-glow animate-gradient-x">
            Our Values
          </h2>
          <p className="text-lg text-center text-blue-200/80 mb-12">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {valuesData.map((value, index) => (
            <ValueCard key={value.title} {...value} delay={index * 100} />
          ))}
        </div>
      </div>
    </div>
  );
}

const ValueCard = ({
  icon: Icon,
  title,
  description,
  delay = 0,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}) => {
  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.1,
    delay,
  });

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={cn(
        "glass-panel p-6 shadow-md transition-all duration-300 scroll-scale-in border-white/10 hover:border-blue-400/30 hover:bg-white/5 hover:scale-105 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)] group",
        isVisible && "visible"
      )}
    >
      <div className="bg-blue-500/20 rounded-lg p-3 w-fit mb-4 group-hover:bg-blue-500/30 transition-colors">
        <Icon className="w-6 h-6 text-blue-300 group-hover:text-white transition-colors" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">{title}</h3>
      <p className="text-blue-100/70 leading-relaxed">{description}</p>
    </div>
  );
};

export default Values;
