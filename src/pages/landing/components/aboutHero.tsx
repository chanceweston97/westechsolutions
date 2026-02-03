import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "@/assets/Container.png";
import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function AboutHero() {
  const { elementRef: leftRef, isVisible: leftVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 0,
  });

  const { elementRef: rightRef, isVisible: rightVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 200,
  });

  const { elementRef: statsRef, isVisible: statsVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 400,
  });

  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50/30 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div
            ref={leftRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "space-y-6 sm:space-y-8 scroll-slide-left",
              leftVisible && "visible"
            )}
          >
            <div className="inline-block bg-white rounded-full px-3 sm:px-4 py-2 shadow-md">
              <span className="text-xs sm:text-sm font-semibold text-gray-700">
                ABOUT US
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0F172A] leading-tight">
              Building Excellence
              <br />
              <span className="bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                Since 2016
              </span>
            </h1>

            <div className="space-y-3 sm:space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
              <p>
                With 8 years of professional software engineering experience,
                we've helped dozens of companies build and scale their digital
                products.
              </p>
              <p>
                Our approach combines technical expertise with a deep
                understanding of business needs, ensuring that every solution we
                deliver drives real value.
              </p>
            </div>

            <Button className="bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:opacity-90 text-white rounded-3xl px-6 sm:px-8 py-4 sm:py-5 md:py-6 text-base sm:text-lg font-semibold shadow-lg w-full sm:w-auto">
              Work With Us
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </div>

          <div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "relative order-first lg:order-last scroll-slide-right",
              rightVisible && "visible"
            )}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={Image}
                alt="Team working on laptops"
                className="rounded-xl w-full h-auto"
              />

              <div className="absolute bottom-4 sm:bottom-6 right-0 bg-linear-to-br from-[#6366F1] to-[#818CF8] rounded-xl p-3 sm:p-4 shadow-2xl">
                <div className="text-white">
                  <div className="text-2xl sm:text-3xl font-bold">8+</div>
                  <div className="text-xs sm:text-sm font-medium">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          ref={statsRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex flex-wrap gap-6 sm:gap-8 pt-6 sm:pt-8 justify-center scroll-slide-up",
            statsVisible && "visible"
          )}
        >
          <Qualities value={8} title="Years Experience" />
          <Qualities value={150} title="Projects Completed" />
          <Qualities value={80} title="Happy Clients" />
          <Qualities value={15} title="Countries Served" />
        </div>
      </div>
    </div>
  );
}

const Qualities = ({ value, title }: { value: number; title: string }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounter();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [hasAnimated]);

  const animateCounter = () => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextValue = Math.min(Math.ceil(increment * currentStep), value);
      setCount(nextValue);

      if (currentStep >= steps) {
        clearInterval(timer);
        setCount(value);
      }
    }, stepDuration);
  };

  return (
    <div ref={elementRef} className="text-center">
      <span className="bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text text-transparent font-bold text-2xl sm:text-3xl md:text-4xl block">
        {count}+
      </span>
      <p className="text-[#64748B] text-xs sm:text-sm mt-1">{title}</p>
    </div>
  );
};

export default AboutHero;
