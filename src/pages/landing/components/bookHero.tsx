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
    <div>
      <div className="flex flex-col items-center justify-center min-h-[70vh] py-12 md:py-20 px-4 sm:px-6 lg:px-10 text-center gap-6 md:gap-10 overflow-hidden bg-linear-to-r from-[#EEF2FF80] to-[#FFF]">
        <p
          ref={badgeRef as React.RefObject<HTMLParagraphElement>}
          className={cn(
            "bg-linear-to-r from-white to-purple-50/50 z-10 text-[#6366F1] font-semibold rounded-3xl p-2 px-3 sm:px-4 text-xs sm:text-sm md:text-base shadow-lg shadow-purple-200/30 scroll-slide-up border border-purple-100/50",
            badgeVisible && "visible"
          )}
        >
          BOOK A CONSULTATION
        </p>
        <h1
          ref={headingRef as React.RefObject<HTMLHeadingElement>}
          className={cn(
            "font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl z-10 text-[#0F172A] bg-radial from-[6366F1] from-30% to-transparent max-w-5xl px-4 scroll-slide-up",
            headingVisible && "visible"
          )}
        >
          Schedule Your Free{" "}
          <span className="bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text font-extrabold text-transparent block sm:inline">
            30-Minute Consultation
          </span>
        </h1>
        <p
          ref={descRef as React.RefObject<HTMLParagraphElement>}
          className={cn(
            "text-[#64748B] text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl px-4 scroll-slide-up",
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
            className="flex gap-2 sm:gap-4 p-4 sm:p-5 md:p-6 text-sm sm:text-base"
          >
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" color="blue" />
            <span className="hidden sm:inline">Powered by Google Calendar</span>
            <span className="sm:hidden">Google Calendar</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default BookHero;
