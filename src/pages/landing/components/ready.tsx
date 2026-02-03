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
    <div className="relative py-20 px-10 overflow-hidden bg-linear-to-br from-[#6366F1] via-[#818CF8] to-[#A855F7]">
      <div
        ref={elementRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "relative max-w-4xl mx-auto text-center flex flex-col items-center gap-8 z-10 rounded-full p-8 scroll-scale-in",
          isVisible && "visible"
        )}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-white">
          Ready to Get Started?
        </h1>
        <p className="text-xl md:text-2xl text-white/90 max-w-2xl">
          Let's discuss your project and bring your ideas to life
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button
            variant="outline"
            className="bg-linear-to-r from-[#0F172A] to-[#1E293B] hover:opacity-90 hover:text-white text-white rounded-3xl flex items-center gap-4 p-6 text-[18px] border-none shadow-lg shadow-black/30"
            onClick={NavigateToBooking}
          >
            Book a Free Consultation
            <Calendar className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            className="bg-white text-[#6366F1] rounded-3xl p-6 flex items-center gap-2 text-[18px] border-none hover:bg-gray-50 shadow-lg"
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
