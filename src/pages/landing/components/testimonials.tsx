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
    <div className="bg-linear-to-b from-[#FAFAFC] to-[#F5F6F9] py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text text-transparent">
            Client Testimonials
          </h1>
          <p className="text-center text-[#64748B] mt-4 text-base sm:text-lg md:text-xl px-4">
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
        "bg-linear-to-br from-white via-purple-50/20 to-indigo-50/20 rounded-2xl p-6 sm:p-8 shadow-lg shadow-purple-200/30 flex flex-col space-y-4 sm:space-y-6 relative scroll-scale-in border border-purple-100/50",
        isVisible && "visible"
      )}
    >
      <div className="text-[#6366F1] text-5xl sm:text-6xl md:text-7xl font-light leading-none opacity-30 absolute top-3 left-4 sm:top-4 sm:left-6">
        <Quote />
      </div>
      <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed mt-6 sm:mt-8 relative z-10">
        "{quote}"
      </p>
      <div className="flex items-center space-x-3 sm:space-x-4 mt-auto">
        <div className="bg-linear-to-br from-[#6366F1] to-[#818CF8] rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-base sm:text-lg">
            {initial}
          </span>
        </div>
        <div>
          <p className="font-bold text-sm sm:text-base text-[#0F172A]">
            {name}
          </p>
          <p className="text-xs sm:text-sm text-[#64748B]">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
