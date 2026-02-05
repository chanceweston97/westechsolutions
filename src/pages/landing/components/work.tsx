import { Calendar, MessageSquare, Code, CheckCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function Work() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const steps = [
    {
      number: 1,
      icon: Calendar,
      title: "Book a Consultation",
      description:
        "Schedule a free consultation to discuss your project requirements and goals.",
    },
    {
      number: 2,
      icon: MessageSquare,
      title: "Define Scope",
      description:
        "We collaborate to create a detailed project plan with clear milestones and deliverables.",
    },
    {
      number: 3,
      icon: Code,
      title: "Development",
      description:
        "Agile development process with regular updates and feedback loops.",
    },
    {
      number: 4,
      icon: CheckCircle,
      title: "Delivery & Support",
      description:
        "Launch your project with ongoing support and maintenance as needed.",
    },
  ];

  return (
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 text-white relative overflow-hidden">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[30%] left-[20%] w-[35vw] h-[35vw] bg-blue-600/15 rounded-full blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] bg-indigo-600/15 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 text-white text-glow animate-gradient-x">
            How It Works
          </h1>
          <p className="text-center text-gray-300 mt-4 text-base sm:text-lg md:text-xl px-4 font-medium">
            A simple, transparent process from start to finish
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-8 sm:mt-12 md:mt-16">
          {steps.map((step, index) => (
            <StepCard key={step.number} {...step} delay={index * 100} />
          ))}
        </div>
      </div>
    </div>
  );
}

const StepCard = ({
  number,
  icon: Icon,
  title,
  description,
  delay = 0,
}: {
  number: number;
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
        "glass-panel p-6 rounded-2xl text-center scroll-scale-in flex flex-col items-center h-full hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)] group",
        isVisible && "visible"
      )}
    >
      <div className="relative inline-block mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
        <div className="bg-blue-600/10 backdrop-blur-md border border-blue-500/20 rounded-2xl p-3 sm:p-4 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center group-hover:bg-blue-600/20 group-hover:border-blue-500/40 transition-all duration-300">
          <Icon
            className="text-blue-400 w-8 h-8 sm:w-10 sm:h-10 group-hover:text-blue-300 transition-colors"
            strokeWidth={1.5}
          />
        </div>
        <div className="absolute -top-2 -right-2 bg-blue-600 rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border-4 border-[oklch(0.15_0.05_260)] shadow-lg">
          <span className="text-white font-bold text-xs sm:text-sm">
            {number}
          </span>
        </div>
      </div>
      <h3 className="font-bold text-base sm:text-lg text-white mb-2 sm:mb-3">
        {title}
      </h3>
      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed px-2">
        {description}
      </p>
    </div>
  );
};

export default Work;
