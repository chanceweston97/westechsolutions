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
    <div className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-[#EEF2FF] to-[#FAF5FF] overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <h2
            ref={titleRef as React.RefObject<HTMLHeadingElement>}
            className={cn(
              "text-3xl sm:text-4xl md:text-5xl font-bold text-center bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text text-transparent mb-8 sm:mb-10 md:mb-12 px-4 scroll-slide-up",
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-linear-to-r from-[#6366F1] via-[#A855F7] to-[#818CF8] bg-clip-text text-transparent px-4">
            Still Have Questions?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Schedule a free consultation to discuss your project and get a
            custom quote.
          </p>
          <Button
            className="bg-linear-to-r from-[#0F172A] to-[#1E293B] hover:opacity-90 text-white rounded-3xl px-6 sm:px-8 py-4 sm:py-5 md:py-6 text-base sm:text-lg font-semibold shadow-lg mt-4"
            onClick={() => Navigate("/book-consultation")}
          >
            Book Free Consultation
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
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
        "bg-linear-to-br from-white via-purple-50/30 to-indigo-50/30 rounded-lg shadow-md shadow-purple-200/20 overflow-hidden transition-all duration-200 scroll-slide-up border border-purple-100/50 hover:shadow-lg hover:shadow-purple-300/40",
        isVisible && "visible"
      )}
    >
      <button
        onClick={() => toggleItem(index)}
        className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
      >
        <span className="text-base sm:text-lg font-semibold text-[#0F172A] pr-3 sm:pr-4">
          {item.question}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 sm:w-5 sm:h-5 text-gray-600 shrink-0 transition-transform duration-200",
            openIndex === index && "transform rotate-180"
          )}
        />
      </button>
      {openIndex === index && (
        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0">
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
};

export default FAQ;
