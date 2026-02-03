import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function ReusableHero({
  badge,
  heading,
  heading2,
  desc,
  nobtn,
}: {
  badge: string;
  heading: string;
  heading2: string;
  desc: string;
  nobtn?: boolean;
}) {
  const Navigate = useNavigate();

  const NavigateToBooking = () => {
    Navigate("/book-consultation");
  };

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
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-12 md:py-20 px-4 sm:px-6 lg:px-10 text-center gap-6 md:gap-10 overflow-hidden bg-linear-to-r from-[#EEF2FF80] to-[#FFF]">
      <p
        ref={badgeRef as React.RefObject<HTMLParagraphElement>}
        className={cn(
          "bg-white z-10 text-[#6366F1] font-semibold rounded-3xl p-2 px-3 sm:px-4 text-xs sm:text-sm md:text-base shadow-lg scroll-scale-in",
          badgeVisible && "visible"
        )}
      >
        {badge}
      </p>
      <h1
        ref={headingRef as React.RefObject<HTMLHeadingElement>}
        className={cn(
          "font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl z-10 text-[#0F172A] bg-radial from-[6366F1] from-30% to-transparent max-w-5xl px-4 scroll-slide-up",
          headingVisible && "visible"
        )}
      >
        {heading}{" "}
        <span className="bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text font-extrabold text-transparent block sm:inline">
          {heading2}
        </span>
      </h1>
      <p
        ref={descRef as React.RefObject<HTMLParagraphElement>}
        className={cn(
          "text-[#64748B] text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl px-4 scroll-slide-up",
          descVisible && "visible"
        )}
      >
        {desc}
      </p>
      <div
        ref={buttonRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "flex gap-4 sm:gap-6 md:gap-8 z-10 flex-wrap justify-center min-h-20 scroll-slide-up",
          buttonVisible && "visible"
        )}
      >
        <Button
          variant="outline"
          className={`${
            nobtn && "hidden"
          } bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:opacity-90 hover:text-white text-white rounded-3xl p-4 sm:p-5 md:p-6 border-none items-center gap-2 text-sm sm:text-base md:text-[18px] shadow-lg shadow-purple-500/30`}
          onClick={NavigateToBooking}
        >
          Book a Consultation
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </Button>
      </div>
    </div>
  );
}

export default ReusableHero;
