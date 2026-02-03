import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function ReadySection() {
  const Navigate = useNavigate();
  const NavigateToBooking = () => {
    Navigate("/book-consultation");
  };

  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <div className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-10 overflow-hidden bg-linear-to-b from-[#EEF2FF] to-[#FAF5FF]">
      <div
        ref={elementRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "relative max-w-4xl mx-auto text-center flex flex-col items-center gap-6 sm:gap-8 z-10 rounded-full p-6 sm:p-8 scroll-scale-in",
          isVisible && "visible"
        )}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold px-4">
          Ready to Start Your Project?
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#64748B] max-w-2xl px-4">
          Let's discuss how we can help bring your ideas to life with expert
          software development.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 w-full sm:w-auto">
          <Button
            variant="outline"
            className="bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:opacity-90 hover:text-white text-white rounded-3xl p-4 sm:p-5 md:p-6 flex items-center justify-center gap-2 text-sm sm:text-base md:text-[18px] border-none shadow-lg shadow-purple-500/30 w-full sm:w-auto"
            onClick={NavigateToBooking}
          >
            Book a Session
          </Button>
          <Button
            variant="outline"
            className="bg-white text-white rounded-3xl p-4 sm:p-5 md:p-6 flex items-center justify-center gap-2 text-sm sm:text-base md:text-[18px] border-2 border-transparent bg-linear-to-r from-[#6366F1] to-[#818CF8] bg-clip-padding hover:from-[#6366F1] hover:to-[#818CF8] hover:text-white shadow-lg shadow-purple-200/30 w-full sm:w-auto transition-all"
            onClick={() => Navigate("/contact")}
          >
            Contact Us
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ReadySection;
