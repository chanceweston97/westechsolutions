import { Button } from "@/components/ui/button";
import { ArrowRight, Cloud, Shield, Code, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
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

  const NavigateToBooking = () => {
    Navigate("/book-consultation");
  };
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[90vh] py-12 md:py-20 px-4 sm:px-6 lg:px-10 text-center gap-6 md:gap-10 overflow-hidden bg-[oklch(0.15_0.05_260)] text-white">
      
      {/* Modern Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[120px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-600/20 rounded-full blur-[120px] opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <p
        ref={badgeRef as React.RefObject<HTMLParagraphElement>}
        className={cn(
          "bg-blue-900/30 backdrop-blur-md border border-blue-500/30 text-blue-200 font-semibold rounded-full p-2 px-6 text-sm md:text-base shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] scroll-slide-up tracking-wide uppercase",
          badgeVisible && "visible"
        )}
      >
        Professional Software Services
      </p>

      <h1
        ref={headingRef as React.RefObject<HTMLHeadingElement>}
        className={cn(
          "font-extrabold tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl z-10 text-white max-w-6xl px-4 scroll-slide-up leading-[1.1] drop-shadow-2xl text-glow",
          headingVisible && "visible"
        )}
      >
        Build professional software{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-200 to-blue-300 block sm:inline z-10 animate-gradient-x bg-[length:200%_auto]">
          that grows with your business.
        </span>
      </h1>
      <p
        ref={descRef as React.RefObject<HTMLParagraphElement>}
        className={cn(
          "text-blue-100/80 text-lg sm:text-xl md:text-2xl max-w-3xl px-4 z-10 scroll-slide-up font-medium leading-relaxed",
          descVisible && "visible"
        )}
      >
        Create standout applications with expert development - it looks great
        and works flawlessly on any device.
      </p>

      <div
        ref={buttonsRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "flex flex-wrap gap-4 sm:gap-6 z-10 justify-center items-center mt-4 scroll-slide-up",
          buttonsVisible && "visible"
        )}
      >
        <Button
          variant="default"
          className="bg-blue-600 hover:bg-blue-500 text-white border-0 rounded-full p-6 px-10 text-lg font-bold shadow-[0_0_30px_-10px_rgba(37,99,235,0.6)] hover:shadow-[0_0_40px_-10px_rgba(37,99,235,0.8)] transition-all duration-300 transform hover:-translate-y-1"
          onClick={NavigateToBooking}
        >
          Book a free session
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        <Button
          variant="ghost"
          className="glass-button rounded-full p-6 px-10 text-lg font-bold text-blue-100 hover:text-white border border-white/10 hover:border-white/30 transition-all duration-300"
        >
          View Our Work
        </Button>
      </div>
    </div>
  );
}

export default Hero;
