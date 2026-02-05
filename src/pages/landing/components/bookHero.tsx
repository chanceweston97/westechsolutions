import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import React from "react";

function BookHero() {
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

  const { elementRef: buttonRef, isVisible: buttonVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 300,
    });

  return (
    <div className="relative">
      <div className="relative flex flex-col items-center justify-center min-h-[70vh] py-12 md:py-20 px-4 sm:px-6 lg:px-10 text-center gap-6 md:gap-10 overflow-hidden bg-[oklch(0.15_0.05_260)]">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-[20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <p
          ref={badgeRef as React.RefObject<HTMLParagraphElement>}
          className={cn(
            "glass-panel z-10 text-blue-300 font-semibold px-3 sm:px-4 py-1 text-xs sm:text-sm md:text-base shadow-lg scroll-scale-in border-blue-500/20",
            badgeVisible && "visible"
          )}
        >
          BOOK A CONSULTATION
        </p>
        <h1
          ref={headingRef as React.RefObject<HTMLHeadingElement>}
          className={cn(
            "font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl z-10 text-white max-w-5xl px-4 scroll-slide-up text-glow",
            headingVisible && "visible"
          )}
        >
          Schedule Your Free{" "}
          <span className="text-blue-400 block sm:inline animate-gradient-x">
            30-Minute Consultation
          </span>
        </h1>
        <p
          ref={descRef as React.RefObject<HTMLParagraphElement>}
          className={cn(
            "text-blue-100/80 text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl px-4 scroll-slide-up z-10",
            descVisible && "visible"
          )}
        >
          Book a time that works for you. We'll discuss your project, answer
          questions, and explore how we can help.
        </p>
        <div
          ref={buttonRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex gap-4 sm:gap-6 md:gap-8 z-10 flex-wrap justify-center scroll-slide-up",
            buttonVisible && "visible"
          )}
        >
          <Button
            variant={"outline"}
            className="flex gap-2 sm:gap-4 p-4 sm:p-5 md:p-6 text-sm sm:text-base glass-button hover:bg-white/10 text-white border-blue-500/30 group hover:scale-105 transition-all duration-300"
          >
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 group-hover:text-blue-400 transition-colors" color="white" />
            <span className="hidden sm:inline">Powered by Google Calendar</span>
            <span className="sm:hidden">Google Calendar</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default BookHero;
