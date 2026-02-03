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
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text text-transparent mb-12">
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
        "bg-linear-to-br from-white via-purple-50/30 to-indigo-50/30 rounded-lg shadow-md shadow-purple-200/20 p-6 flex gap-6 items-start hover:shadow-lg hover:shadow-purple-300/40 transition-shadow scroll-slide-left border border-purple-100/50",
        isVisible && "visible"
      )}
    >
      <div className="bg-linear-to-br from-[#6366F1] to-[#818CF8] rounded-lg px-4 py-2 shrink-0">
        <span className="text-white font-bold text-lg">{year}</span>
      </div>
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-[#0F172A] mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default Journey;
