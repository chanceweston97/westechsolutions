import { Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function Testimonials() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const testimonials = [
    {
      quote:
        "Outstanding work! The project was delivered on time and exceeded our expectations. Highly recommended for any software development needs.",
      name: "Sarah Johnson",
      initial: "S",
      title: "CTO at TechStart Inc",
    },
    {
      quote:
        "Professional, efficient, and incredibly skilled. Our application performance improved by 300% after the optimization work.",
      name: "Michael Chen",
      initial: "M",
      title: "Product Manager at DataFlow Systems",
    },
    {
      quote:
        "The best developer we have worked with. Clear communication, expert technical skills, and a genuine commitment to our success.",
      name: "Emily Rodriguez",
      initial: "E",
      title: "Founder at CloudVentures",
    },
  ];

  return (
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 text-white relative overflow-hidden">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[10%] w-[50vw] h-[50vw] bg-purple-600/10 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[10%] w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[120px] opacity-20 animate-pulse animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center mt-8 sm:mt-12 md:mt-20 text-white text-glow animate-gradient-x">
            Client Testimonials
          </h1>
          <p className="text-center text-blue-100 mt-4 text-base sm:text-lg md:text-xl px-4 font-medium">
            What clients say about working with us
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 md:mt-16">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              {...testimonial}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const TestimonialCard = ({
  quote,
  name,
  initial,
  title,
  delay = 0,
}: {
  quote: string;
  name: string;
  initial: string;
  title: string;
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
        "glass-panel p-6 sm:p-8 flex flex-col space-y-4 sm:space-y-6 relative scroll-scale-in hover:border-blue-500/30 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)] group",
        isVisible && "visible"
      )}
    >
      <div className="text-blue-500/20 text-5xl sm:text-6xl md:text-7xl font-light leading-none absolute top-3 left-4 sm:top-4 sm:left-6 group-hover:text-blue-500/30 transition-colors">
        <Quote />
      </div>
      <p className="text-sm sm:text-base text-blue-100 leading-relaxed mt-6 sm:mt-8 relative z-10 italic font-medium">
        "{quote}"
      </p>
      <div className="flex items-center space-x-3 sm:space-x-4 mt-auto">
        <div className="bg-blue-600/20 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center shrink-0 border border-blue-500/30 group-hover:border-blue-500/50 group-hover:bg-blue-600/30 transition-all">
          <span className="text-blue-300 font-bold text-base sm:text-lg group-hover:text-white transition-colors">
            {initial}
          </span>
        </div>
        <div>
          <p className="font-bold text-sm sm:text-base text-white">
            {name}
          </p>
          <p className="text-xs sm:text-sm text-blue-400">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
