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
    <div className="relative flex flex-col items-center justify-center min-h-[70vh] py-12 md:py-20 px-4 sm:px-6 lg:px-10 text-center gap-6 md:gap-10 overflow-hidden bg-[oklch(0.15_0.05_260)]">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[120px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-600/20 rounded-full blur-[120px] opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <p
        ref={badgeRef as React.RefObject<HTMLParagraphElement>}
        className={cn(
          "glass-panel z-10 text-blue-300 font-semibold px-3 sm:px-4 py-1 text-xs sm:text-sm md:text-base shadow-lg scroll-scale-in border-blue-500/20",
          badgeVisible && "visible"
        )}
      >
        {badge}
      </p>
      <h1
        ref={headingRef as React.RefObject<HTMLHeadingElement>}
        className={cn(
          "font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl z-10 text-white max-w-5xl px-4 scroll-slide-up leading-tight",
          headingVisible && "visible"
        )}
      >
        {heading}{" "}
        <span className="text-blue-400 block sm:inline">
          {heading2}
        </span>
      </h1>
      <p
        ref={descRef as React.RefObject<HTMLParagraphElement>}
        className={cn(
          "text-blue-100/80 text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl px-4 scroll-slide-up z-10",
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
          } glass-button hover:bg-white/10 text-white px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base md:text-lg border-blue-500/30`}
          onClick={NavigateToBooking}
        >
          Book a Consultation
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}

export default ReusableHero;
