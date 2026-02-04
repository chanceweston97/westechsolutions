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
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 text-white">
            How It Works
          </h1>
          <p className="text-center text-gray-300 mt-4 text-base sm:text-lg md:text-xl px-4">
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
      className={cn("glass-panel p-6 rounded-2xl text-center scroll-scale-in flex flex-col items-center h-full", isVisible && "visible")}
    >
      <div className="relative inline-block mb-4 sm:mb-6">
        <div className="bg-blue-600/20 backdrop-blur-md border border-blue-500/30 rounded-2xl p-3 sm:p-4 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center shadow-lg shadow-blue-500/10">
          <Icon
            className="text-blue-300 w-8 h-8 sm:w-10 sm:h-10"
            strokeWidth={2}
          />
        </div>
        <div className="absolute -top-2 -right-2 bg-blue-600 rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border-4 border-[#0F172A] shadow-lg">
          <span className="text-white font-bold text-xs sm:text-sm">
            {number}
          </span>
        </div>
      </div>
      <h3 className="font-bold text-base sm:text-lg text-white mb-2 sm:mb-3">
        {title}
      </h3>
      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed px-2">
        {description}
      </p>
    </div>
  );
};

export default Work;
