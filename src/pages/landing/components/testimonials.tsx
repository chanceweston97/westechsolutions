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
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 text-white">
            Client Testimonials
          </h1>
          <p className="text-center text-gray-300 mt-4 text-base sm:text-lg md:text-xl px-4">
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
        "bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-lg flex flex-col space-y-4 sm:space-y-6 relative scroll-scale-in hover:bg-white/10 transition-colors",
        isVisible && "visible"
      )}
    >
      <div className="text-blue-500/30 text-5xl sm:text-6xl md:text-7xl font-light leading-none absolute top-3 left-4 sm:top-4 sm:left-6">
        <Quote />
      </div>
      <p className="text-sm sm:text-base text-white leading-relaxed mt-6 sm:mt-8 relative z-10">
        "{quote}"
      </p>
      <div className="flex items-center space-x-3 sm:space-x-4 mt-auto">
        <div className="bg-blue-600 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-base sm:text-lg">
            {initial}
          </span>
        </div>
        <div>
          <p className="font-bold text-sm sm:text-base text-white">
            {name}
          </p>
          <p className="text-xs sm:text-sm text-[#64748B]">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
