import { Button } from "@/components/ui/button";
import { Cloud, Code, Database, Shield, Smartphone, Zap } from "lucide-react";
import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function Services({ noTitle }: { noTitle?: boolean }) {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <div className="max-w-7xl mx-auto py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-10">
      <div
        ref={titleRef as React.RefObject<HTMLDivElement>}
        className={cn(
          `${noTitle && "hidden"}`,
          "scroll-slide-up",
          titleVisible && "visible"
        )}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text text-transparent">
          Services
        </h1>
        <p className="text-center text-[#64748B] mt-4 text-base sm:text-lg md:text-xl px-4">
          Comprehensive software development services tailored to your needs
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 md:mt-16">
        <ServicesList
          icon={<Code />}
          title="Web Development"
          desc="Custom web applications built with modern frameworks and best practices for scalability and performance."
        />
        <ServicesList
          icon={<Smartphone />}
          title="Mobile App Development"
          desc="Native and cross-platform mobile applications that deliver exceptional user experiences."
        />
        <ServicesList
          icon={<Cloud />}
          title="Cloud Architecture"
          desc="Scalable cloud solutions using AWS, Azure, and
GCP for reliable and cost-effective infrastructure."
        />
        <ServicesList
          icon={<Database />}
          title="API Development"
          desc="RESTful and GraphQL APIs designed for
performance, security, and seamless integration."
        />
        <ServicesList
          icon={<Shield />}
          title="Security Consulting"
          desc="Comprehensive security audits and implementation
of best practices to protect your applications."
        />
        <ServicesList
          icon={<Zap />}
          title="Performance Optimization"
          desc="Speed up your applications with expert optimization
techniques and monitoring solutions."
        />
      </div>
    </div>
  );
}

export default Services;

const ServicesList = ({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) => {
  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.1,
    delay: 100,
  });

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={cn(
        "border border-gray-200 bg-linear-to-br from-white to-purple-50/30 rounded-2xl p-6 sm:p-8 py-10 sm:py-14 flex flex-col space-y-4 hover:shadow-lg hover:shadow-purple-200/50 hover:border-purple-300 hover:scale-105 transition-all duration-300 ease-in-out scroll-slide-up relative overflow-hidden",
        isVisible && "visible"
      )}
    >
      <span className="bg-linear-to-br from-[#6366F1] via-[#A855F7] to-[#818CF8] rounded-2xl p-3 sm:p-4 text-white w-fit shadow-lg shadow-purple-500/40">
        <div className="w-5 h-5 sm:w-6 sm:h-6">{icon}</div>
      </span>
      <p className="text-base sm:text-lg font-semibold text-[#0F172A]">
        {title}
      </p>
      <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
        {desc}
      </p>
      <Button
        variant="outline"
        className="border border-[#6366F1] rounded-3xl w-fit text-[#6366F1] hover:bg-linear-to-r hover:from-[#6366F1] hover:to-[#818CF8] hover:text-white hover:border-transparent text-sm sm:text-base mt-2 transition-all duration-300 ease-in-out"
      >
        Learn More
      </Button>
    </div>
  );
};
