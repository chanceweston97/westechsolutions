import { Button } from "@/components/ui/button";
import { Calendar, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function Ready() {
  const Navigate = useNavigate();
  const NavigateToBooking = () => {
    Navigate("/book-consultation");
  };

  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <div className="relative py-20 px-10 overflow-hidden bg-[oklch(0.15_0.05_260)]">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[120px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[10%] w-[50vw] h-[50vw] bg-indigo-600/20 rounded-full blur-[120px] opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div
        ref={elementRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "relative max-w-4xl mx-auto text-center flex flex-col items-center gap-8 z-10 rounded-3xl p-12 scroll-scale-in bg-white/5 backdrop-blur-lg border border-white/10 shadow-2xl glass-panel",
          isVisible && "visible"
        )}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-white text-glow animate-gradient-x">
          Ready to Get Started?
        </h1>
        <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-medium">
          Let's discuss your project and bring your ideas to life
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button
            variant="outline"
            className="primary-button rounded-3xl flex items-center gap-4 p-6 text-[18px] border-none shadow-lg shadow-blue-500/30 hover:scale-105 transition-all duration-300"
            onClick={NavigateToBooking}
          >
            Book a Free Consultation
            <Calendar className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            className="glass-button rounded-3xl p-6 flex items-center gap-2 text-[18px] border border-white/20 backdrop-blur-sm shadow-lg hover:scale-105 transition-all duration-300"
            onClick={() => Navigate("/contact")}
          >
            Contact Us
            <MessageCircle className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Ready;
