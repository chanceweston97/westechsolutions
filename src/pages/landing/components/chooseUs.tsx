import { Trophy, Users, Rocket, Clock } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function ChooseUs() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const features = [
    {
      icon: Trophy,
      title: "8 Years of Experience",
      description:
        "Proven track record delivering high-quality software solutions across various industries.",
    },
    {
      icon: Users,
      title: "Solid Client Base",
      description:
        "Trusted by startups and enterprises alike for reliable, professional service.",
    },
    {
      icon: Rocket,
      title: "Fast Delivery",
      description:
        "Efficient project execution without compromising on quality or attention to detail.",
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description:
        "Work with your timeline and availability for seamless collaboration.",
    },
  ];

  return (
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 text-white relative overflow-hidden">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[40vw] h-[40vw] bg-indigo-600/10 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-3000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center mt-8 sm:mt-12 md:mt-20 text-white text-glow animate-gradient-x">
            Why Choose Us
          </h1>
          <p className="text-center text-blue-100 mt-4 text-base sm:text-lg md:text-xl px-4 font-medium">
            Proven expertise and commitment to excellence
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8 sm:mt-12 md:mt-16">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} delay={index * 100} />
          ))}
        </div>
      </div>
    </div>
  );
}

const FeatureCard = ({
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
        "glass-panel p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:space-x-4 scroll-slide-up hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)] group",
        isVisible && "visible"
      )}
    >
      <div className="bg-blue-600/20 rounded-2xl p-3 sm:p-4 w-fit h-fit text-blue-300 shrink-0 shadow-lg shadow-blue-500/10 group-hover:bg-blue-600/30 group-hover:text-white transition-colors">
        <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-base sm:text-lg text-white mb-2 group-hover:text-blue-300 transition-colors">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-blue-100 leading-relaxed font-medium">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ChooseUs;
