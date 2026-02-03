import { Button } from "@/components/ui/button";
import { ArrowRight, Cloud, Shield, Code, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import React from "react";

function Hero() {
  const Navigate = useNavigate();

  const { elementRef: badgeRef, isVisible: badgeVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 0,
  });

  const { elementRef: headingRef, isVisible: headingVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 100,
    });

  const { elementRef: descRef, isVisible: descVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 200,
  });

  const { elementRef: buttonsRef, isVisible: buttonsVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 300,
    });

  const { elementRef: statsRef, isVisible: statsVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 400,
  });

  const NavigateToBooking = () => {
    Navigate("/book-consultation");
  };
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[90vh] py-12 md:py-20 px-4 sm:px-6 lg:px-10 text-center gap-6 md:gap-10 overflow-hidden bg-linear-to-r from-[#EEF2FF80] to-[#FFF]">
      <div className="absolute top-[10vh] right-[15vw] z-10 hidden lg:block animate-fade-in-up">
        <div className="bg-[#1E293B] rounded-lg p-4 shadow-xl w-64 h-30 animate-float will-change-transform">
          <div className="flex gap-2 mb-3">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <pre className="text-xs text-green-400 font-mono mt-5 text-left">
            <code className="text-sm text-purple-400">
              {`const `}
              <span className="text-blue-400">build</span>
              {` = () => {`}
              <span className="text-gray-400">
                <br /> {"    "} return{" "}
                <span className="text-green-400">'amazing'</span>;
              </span>

              {`
};`}
            </code>
          </pre>
        </div>
      </div>

      <div className="absolute left-[5vw] top-[25vh] z-10 hidden lg:block animate-fade-in-up animation-delay-200">
        <div className="bg-linear-to-br from-white to-purple-50/30 rounded-2xl p-4 shadow-lg shadow-purple-200/30 animate-float will-change-transform border border-purple-100/50">
          <div className=" flex items-center gap-3 w-64 h-25">
            <div className="bg-linear-to-br from-[#6366F1] to-[#818CF8] rounded-xl p-3 shrink-0 shadow-lg shadow-purple-500/30">
              <Code className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <div className="h-2 bg-gray-200 rounded w-full"></div>
              <div className="h-2 bg-gray-200 rounded w-3/4"></div>
              <div className="h-2 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <div className="h-2 bg-gray-100 rounded w-full"></div>
            <div className="h-2 bg-gray-100 rounded w-3/4"></div>
            <div className="h-2 bg-gray-100 rounded w-1/2"></div>
          </div>
        </div>
      </div>

      <div className="absolute right-[10vw] top-[35vh] z-10 hidden lg:block animate-fade-in-up animation-delay-400">
        <div className="bg-white rounded-2xl p-4 shadow-lg animate-float will-change-transform">
          <div className=" flex items-center gap-3 w-64 h-25">
            <div className="bg-[#6366F1] rounded-xl p-3 shrink-0">
              <Zap className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <div className="h-2 bg-gray-200 rounded w-full"></div>
              <div className="h-2 bg-gray-200 rounded w-3/4"></div>
              <div className="h-2 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <div className="h-2 bg-gray-100 rounded w-full"></div>
            <div className="h-2 bg-gray-100 rounded w-3/4"></div>
          </div>
        </div>
      </div>
      <p
        ref={badgeRef as React.RefObject<HTMLParagraphElement>}
        className={cn(
          "bg-white z-10 text-[#6366F1] font-semibold rounded-3xl p-2 px-3 sm:px-4 text-xs sm:text-sm md:text-base shadow-lg scroll-slide-up",
          badgeVisible && "visible"
        )}
      >
        PROFESSIONAL SOFTWARE SERVICES
      </p>

      <h1
        ref={headingRef as React.RefObject<HTMLHeadingElement>}
        className={cn(
          "font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl z-10 text-[#0F172A] bg-radial from-[6366F1] from-30% to-transparent max-w-5xl px-4 scroll-slide-up",
          headingVisible && "visible"
        )}
      >
        Build professional software{" "}
        <span className="bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text font-extrabold text-transparent block sm:inline z-10">
          that grows with your business.
        </span>
      </h1>
      <p
        ref={descRef as React.RefObject<HTMLParagraphElement>}
        className={cn(
          "text-[#64748B] text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl px-4 z-10 scroll-slide-up",
          descVisible && "visible"
        )}
      >
        Create standout applications with expert development - it looks great
        and works flawlessly on any device.
      </p>

      <div
        ref={buttonsRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "flex flex-wrap gap-3 sm:gap-4 md:gap-6 lg:gap-8 z-10 justify-center items-center min-h-20 scroll-slide-up",
          buttonsVisible && "visible"
        )}
      >
        <Button
          variant="outline"
          className="bg-white rounded-3xl p-4 py-5 sm:p-4 md:p-6 font-bold flex items-center gap-2 text-sm sm:text-base md:text-[18px] lg:place-self-end"
        >
          <span className="bg-linear-to-br from-[#6366F1] to-[#818CF8] rounded-full text-white p-1.5 sm:p-2">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <span className="hidden sm:inline">Secure & Reliable</span>
          <span className="sm:hidden">Secure</span>
        </Button>
        <Button
          variant="outline"
          className="bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:opacity-90 hover:text-white text-white rounded-3xl p-3 sm:p-4 md:p-6 border-none flex items-center gap-2 text-sm sm:text-base md:text-[18px]"
          onClick={NavigateToBooking}
        >
          Book a free session
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </Button>
        <Button
          variant="outline"
          className="bg-white rounded-3xl p-3 sm:p-4 md:p-6 flex items-center gap-2 text-sm sm:text-base md:text-[18px] border border-[#6366F1] text-[#6366F1] hover:bg-linear-to-r hover:from-[#6366F1] hover:to-[#818CF8] hover:text-white hover:border-transparent transition-all"
        >
          Get Started
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </Button>
        <Button
          variant="outline"
          className="bg-white rounded-3xl p-4 py-5 sm:p-4 md:p-6 font-bold flex items-center gap-2 text-sm sm:text-base md:text-[18px] lg:place-self-end"
        >
          <span className="bg-[#6366F1] rounded-full text-white p-1.5 sm:p-2">
            <Cloud className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <span className="hidden sm:inline">Cloud Native</span>
          <span className="sm:hidden">Cloud</span>
        </Button>
      </div>
      <div
        ref={statsRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-14 z-10 scroll-slide-up",
          statsVisible && "visible"
        )}
      >
        <Qualities value={8} title="Years Experience" />
        <Qualities value={150} title="Projects Completed" />
        <Qualities value={80} title="Happy Clients" />
        <Qualities value={15} title="Countries Served" />
      </div>
      <div className="h-[80vw] w-[80vw] z-0 bg-radial from-[#818df844] from-5% via-[#818df807]  to-transparent absolute "></div>
    </div>
  );
}

export default Hero;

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
      <span className="text-[#6366F1] font-bold text-2xl sm:text-3xl md:text-4xl block">
        {count}+
      </span>
      <p className="text-[#64748B] text-xs sm:text-sm mt-1">{title}</p>
    </div>
  );
};
