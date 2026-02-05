import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const journeyData = [
  {
    year: "2016",
    title: "The Beginning",
    description:
      "Started as a solo freelancer, building websites and applications for local businesses. Focused on delivering quality work and building lasting relationships.",
  },
  {
    year: "2019",
    title: "Expansion",
    description:
      "Expanded services to include mobile app development and cloud architecture. Started working with international clients and larger projects.",
  },
  {
    year: "2024",
    title: "Today",
    description:
      "Now serving clients across 15+ countries with a full suite of software development services. Continuing to innovate and deliver exceptional results.",
  },
];

function Journey() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[oklch(0.15_0.05_260)] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[20%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[20%] left-[10%] w-[40vw] h-[40vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12 text-glow animate-gradient-x">
            Our Journey
          </h2>
        </div>

        <div className="space-y-6">
          {journeyData.map((event, index) => (
            <JourneyCard key={index} {...event} delay={index * 150} />
          ))}
        </div>
      </div>
    </div>
  );
}

const JourneyCard = ({
  year,
  title,
  description,
  delay = 0,
}: {
  year: string;
  title: string;
  description: string;
  delay?: number;
}) => {
  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.1,
    delay,
  });

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={cn(
        "glass-panel p-6 flex gap-6 items-start transition-all duration-300 scroll-slide-left border-white/10 hover:border-blue-400/30 hover:scale-[1.02] hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)] group",
        isVisible && "visible"
      )}
    >
      <div className="bg-blue-500/20 rounded-lg px-4 py-2 shrink-0 border border-blue-500/30 group-hover:bg-blue-500/30 transition-colors">
        <span className="text-blue-300 font-bold text-lg group-hover:text-white transition-colors">{year}</span>
      </div>
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">{title}</h3>
        <p className="text-blue-100/70 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default Journey;
