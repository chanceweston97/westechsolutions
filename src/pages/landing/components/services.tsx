import { Button } from "@/components/ui/button";
import { ArrowRight, Cloud, Code, Database, Shield, Smartphone, Zap } from "lucide-react";
import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function Services({ noTitle }: { noTitle?: boolean }) {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  return (
    <div className="relative w-full overflow-hidden py-12 sm:py-16 md:py-20">
      {/* Modern Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[-10%] w-[40vw] h-[40vw] bg-purple-600/20 rounded-full blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[40vw] h-[40vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-white relative z-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
        className={cn(
          `${noTitle && "hidden"}`,
          "scroll-slide-up",
          titleVisible && "visible"
        )}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center mt-8 sm:mt-12 md:mt-20 text-white text-glow animate-gradient-x">
          Services
        </h1>
        <p className="text-center text-blue-100 mt-4 text-base sm:text-lg md:text-xl px-4 font-medium">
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
        "glass-panel p-6 sm:p-8 py-10 sm:py-14 flex flex-col space-y-4 scroll-slide-up relative overflow-hidden group hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)]",
        isVisible && "visible"
      )}
    >
      <span className="bg-blue-600/20 rounded-2xl p-3 sm:p-4 text-blue-300 w-fit shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-600/30 group-hover:text-white">
        <div className="w-5 h-5 sm:w-6 sm:h-6">{icon}</div>
      </span>
      <p className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
        {title}
      </p>
      <p className="text-sm sm:text-base text-blue-100 leading-relaxed font-medium">
        {desc}
      </p>
      <Button
        variant="ghost"
        className="text-blue-400 hover:text-white hover:bg-blue-600/20 p-0 h-auto font-semibold flex items-center gap-2 w-fit transition-all group/btn"
      >
        Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
      </Button>
    </div>
  );
};
