import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function Projects() {
  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <div className="bg-linear-to-b from-[#FAFAFC] to-[#F5F6F9] py-12 sm:py-16 md:py-20">
      <div
        ref={elementRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 scroll-slide-up",
          isVisible && "visible"
        )}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text text-transparent">
          Featured Projects
        </h1>
        <p className="text-center text-[#64748B] mt-4 text-base sm:text-lg md:text-xl px-4">
          Real results from real projects
        </p>
      </div>
    </div>
  );
}

export default Projects;
