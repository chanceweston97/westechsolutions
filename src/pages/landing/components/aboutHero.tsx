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
    <div className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[oklch(0.15_0.05_260)] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div
            ref={leftRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "space-y-6 sm:space-y-8 scroll-slide-left",
              leftVisible && "visible"
            )}
          >
            <div className="inline-block glass-panel px-3 sm:px-4 py-2 border-blue-500/20">
              <span className="text-xs sm:text-sm font-semibold text-blue-300">
                ABOUT US
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              Building Excellence
              <br />
              <span className="text-blue-400">
                Since 2016
              </span>
            </h1>

            <div className="space-y-3 sm:space-y-4 text-base sm:text-lg text-blue-100/80 leading-relaxed">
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

            <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-6 sm:px-8 py-4 sm:py-5 md:py-6 text-base sm:text-lg font-semibold shadow-lg shadow-blue-500/20 w-full sm:w-auto border-none primary-button hover:scale-105 transition-all duration-300 group">
              Work With Us
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "relative order-first lg:order-last scroll-slide-right",
              rightVisible && "visible"
            )}
          >
            <div className="relative rounded-2xl overflow-hidden glass-panel border-white/10 p-2">
              <img
                src={Image}
                alt="Team working on laptops"
                className="rounded-xl w-full h-auto"
              />

              <div className="absolute bottom-6 sm:bottom-8 right-4 glass-panel p-3 sm:p-4 border-white/20 bg-black/40 backdrop-blur-xl">
                <div className="text-white">
                  <div className="text-2xl sm:text-3xl font-bold">8+</div>
                  <div className="text-xs sm:text-sm font-medium text-blue-200">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          ref={statsRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex flex-wrap gap-6 sm:gap-8 pt-12 sm:pt-16 justify-center scroll-slide-up",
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
    <div ref={elementRef} className="text-center glass-panel p-6 rounded-xl border-white/5 min-w-[160px] hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-blue-500/30 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)]">
      <span className="text-white font-bold text-2xl sm:text-3xl md:text-4xl block text-glow">
        {count}+
      </span>
      <p className="text-blue-200/70 text-xs sm:text-sm mt-1">{title}</p>
    </div>
  );
};

export default AboutHero;
