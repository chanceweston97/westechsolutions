import { useState } from "react";
import { ChevronDown, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqData = [
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, PayPal, and bank transfers. For enterprise clients, we can arrange custom payment terms.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer:
      "Yes, you can upgrade your plan at any time. Simply contact our support team, and we'll help you transition to a plan that better suits your needs.",
  },
  {
    question: "What happens after the support period ends?",
    answer:
      "After the support period ends, you can continue using the software as-is, or you can renew your support plan to receive ongoing updates, maintenance, and assistance.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a 30-day money-back guarantee on all our plans. If you're not satisfied with our service, contact us within 30 days for a full refund.",
  },
];

function FAQ() {
  const Navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  const { elementRef: questionsRef, isVisible: questionsVisible } =
    useScrollAnimation({
      threshold: 0.1,
      delay: 200,
    });

  const { elementRef: ctaRef, isVisible: ctaVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 400,
  });

  return (
    <div className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[oklch(0.15_0.05_260)] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[40vw] h-[40vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <h2
            ref={titleRef as React.RefObject<HTMLHeadingElement>}
            className={cn(
              "text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-8 sm:mb-10 md:mb-12 px-4 scroll-slide-up text-glow animate-gradient-x",
              titleVisible && "visible"
            )}
          >
            Frequently Asked Questions
          </h2>

          <div
            ref={questionsRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "space-y-3 sm:space-y-4",
              questionsVisible && "visible"
            )}
          >
            {faqData.map((item, index) => (
              <FAQItem
                key={index}
                item={item}
                index={index}
                openIndex={openIndex}
                toggleItem={toggleItem}
                delay={index * 100}
              />
            ))}
          </div>
        </div>

        <div
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "text-center space-y-4 sm:space-y-6 scroll-slide-up",
            ctaVisible && "visible"
          )}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white px-4 text-glow">
            Still Have Questions?
          </h2>
          <p className="text-base sm:text-lg text-blue-100/80 max-w-2xl mx-auto px-4">
            Schedule a free consultation to discuss your project and get a
            custom quote.
          </p>
          <Button
            className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-6 sm:px-8 py-4 sm:py-5 md:py-6 text-base sm:text-lg font-semibold shadow-lg mt-4 border-none primary-button hover:scale-105 transition-all duration-300 group"
            onClick={() => Navigate("/book-consultation")}
          >
            Book Free Consultation
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
}

const FAQItem = ({
  item,
  index,
  openIndex,
  toggleItem,
  delay = 0,
}: {
  item: { question: string; answer: string };
  index: number;
  openIndex: number | null;
  toggleItem: (index: number) => void;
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
        "glass-panel rounded-xl shadow-md overflow-hidden transition-all duration-300 scroll-slide-up border-white/10 hover:border-blue-400/30 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)] group",
        isVisible && "visible"
      )}
    >
      <button
        onClick={() => toggleItem(index)}
        className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-base sm:text-lg font-semibold text-white pr-3 sm:pr-4">
          {item.question}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 sm:w-5 sm:h-5 text-blue-300 shrink-0 transition-transform duration-200",
            openIndex === index && "transform rotate-180"
          )}
        />
      </button>
      {openIndex === index && (
        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0">
          <p className="text-sm sm:text-base text-blue-100/70 leading-relaxed">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
};

export default FAQ;
