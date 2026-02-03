import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

function PaymentPlan() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const plans: Array<{
    name: string;
    subtitle: string;
    price: string;
    priceLabel: string;
    features: string[];
    buttonStyle: "primary" | "outline";
    badge?: string;
  }> = [
    {
      name: "Starter",
      subtitle: "Perfect for small projects and MVPs",
      price: "$2,500",
      priceLabel: "per project",
      features: [
        "Up to 3 pages/screens",
        "Responsive design",
        "Basic SEO optimization",
        "2 rounds of revisions",
        "30 days of support",
        "Source code included",
      ],
      buttonStyle: "outline",
    },
    {
      name: "Professional",
      subtitle: "Ideal for growing businesses",
      price: "$5,000",
      priceLabel: "per project",
      features: [
        "Up to 10 pages/screens",
        "Advanced responsive design",
        "Full SEO optimization",
        "API integration",
        "4 rounds of revisions",
        "60 days of support",
        "Source code included",
        "Performance optimization",
      ],
      buttonStyle: "primary",
      badge: "Most Popular",
    },
    {
      name: "Enterprise",
      subtitle: "For complex applications and ongoing work",
      price: "Custom",
      priceLabel: "contact us",
      features: [
        "Unlimited pages/screens",
        "Custom architecture",
        "Advanced integrations",
        "Dedicated support",
        "Unlimited revisions",
        "90+ days of support",
        "Source code included",
        "Performance optimization",
        "Security audit",
        "Cloud deployment",
      ],
      buttonStyle: "outline",
    },
  ];

  return (
    <div className="bg-linear-to-b from-[#FAFAFC] to-[#F5F6F9] py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={cn("scroll-slide-up", titleVisible && "visible")}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mt-8 sm:mt-12 md:mt-20 bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text text-transparent">
            Pricing
          </h1>
          <p className="text-center text-[#64748B] mt-4 text-base sm:text-lg md:text-xl px-4">
            Choose the plan that fits your needs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 md:mt-16 items-stretch">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} delay={index * 100} />
          ))}
        </div>
      </div>
    </div>
  );
}

const PricingCard = ({
  name,
  subtitle,
  price,
  priceLabel,
  features,
  buttonStyle,
  badge,
  delay = 0,
}: {
  name: string;
  subtitle: string;
  price: string;
  priceLabel: string;
  features: string[];
  buttonStyle: "primary" | "outline";
  badge?: string;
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
        "bg-linear-to-br from-white via-purple-50/30 to-indigo-50/30 rounded-2xl p-6 sm:p-8 shadow-lg shadow-purple-200/30 flex flex-col relative h-full scroll-scale-in border border-purple-100/50",
        isVisible && "visible"
      )}
    >
      {badge && (
        <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] text-white px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-bold z-10">
          {badge}
        </div>
      )}
      <div className="flex flex-col gap-3 sm:gap-4 h-full text-center">
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-2">
            {name}
          </h3>
          <p className="text-[#64748B] text-xs sm:text-sm">{subtitle}</p>
        </div>
        <div className="my-3 sm:my-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mx-auto">
              {price}
            </span>
          </div>
          <p className="text-[#64748B] text-xs sm:text-sm mt-1">{priceLabel}</p>
        </div>
        <div className="flex flex-col gap-2 sm:gap-3 my-3 sm:my-4 grow">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-2 sm:gap-3">
              <div className="bg-linear-to-br from-[#6366F1] to-[#818CF8] rounded-full p-1 shrink-0 mt-0.5">
                <Check className="text-white w-3 h-3 sm:w-4 sm:h-4" />
              </div>
              <span className="text-[#64748B] text-xs sm:text-sm leading-relaxed text-left">
                {feature}
              </span>
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          className={
            buttonStyle === "primary"
              ? "bg-linear-to-r from-[#6366F1] to-[#818CF8] text-white rounded-3xl p-4 sm:p-5 md:p-6 border-none hover:opacity-90 mt-auto w-full text-sm sm:text-base"
              : "bg-white text-[#6366F1] rounded-3xl p-4 sm:p-5 md:p-6 border border-[#6366F1] hover:bg-gray-50 mt-auto w-full text-sm sm:text-base"
          }
        >
          Get Started
        </Button>
      </div>
    </div>
  );
};

export default PaymentPlan;
