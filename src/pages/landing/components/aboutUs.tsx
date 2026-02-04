import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import image from "@/assets/about.png";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function AboutUs() {
  const Navigate = useNavigate();

  const NavigateToAboutPage = () => {
    Navigate("/about");
  };

  const { elementRef: leftRef, isVisible: leftVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 0,
  });

  const { elementRef: rightRef, isVisible: rightVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 200,
  });

  return (
    <div className="bg-[oklch(0.15_0.05_260)] py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-10 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div
            ref={leftRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "flex flex-col gap-4 sm:gap-6 scroll-slide-left",
              leftVisible && "visible"
            )}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
              About Us
            </h1>
            <div className="flex flex-col gap-3 sm:gap-4 text-gray-300 text-base sm:text-lg leading-relaxed">
              <p>
                With 8 years of professional software engineering experience,
                we've helped dozens of companies build and scale their digital
                products. From startups to enterprises, we bring technical
                expertise and a product-focused mindset to every project.
              </p>
              <p>
                Our approach combines modern development practices with proven
                architectural patterns to deliver solutions that are not just
                functional, but maintainable and scalable for the long term.
              </p>
            </div>
            <div className="mt-2 sm:mt-4">
              <Button
                variant="outline"
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-3xl p-4 sm:p-5 md:p-6 flex items-center gap-2 text-sm sm:text-base md:text-[18px] border-none hover:text-white w-full sm:w-auto"
                onClick={NavigateToAboutPage}
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </div>

          <div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "relative order-first lg:order-last scroll-slide-right",
              rightVisible && "visible"
            )}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center bg-black/50">
                <img
                  src={image}
                  alt="Man image"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <div className="absolute bottom-4 sm:bottom-6 right-0 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-4 sm:p-6 text-white shadow-xl">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold">
                    8+
                  </div>
                  <div className="text-xs sm:text-sm font-semibold mt-1">
                    Years
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
