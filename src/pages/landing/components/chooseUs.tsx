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
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 text-white">
            Why Choose Us
          </h1>
          <p className="text-center text-gray-300 mt-4 text-base sm:text-lg md:text-xl px-4">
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
        "bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row gap-4 sm:space-x-4 scroll-slide-up hover:bg-white/10 transition-colors",
        isVisible && "visible"
      )}
    >
      <div className="bg-blue-600 rounded-2xl p-3 sm:p-4 w-fit h-fit text-white shrink-0 shadow-lg shadow-blue-500/20">
        <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-base sm:text-lg text-white mb-2">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ChooseUs;
