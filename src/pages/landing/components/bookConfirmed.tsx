import { Check, Calendar, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BookingData } from "../book";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
const nextSteps = [
  {
    icon: Check,
    text: "Check your email for a Google Calendar invite with the meeting link",
    boldText: "Google Calendar",
  },
  {
    icon: Check,
    text: "The event has been added to your Google Calendar automatically",
  },
  {
    icon: Video,
    text: "We'll meet via Google Meet (link included in calendar invite)",
  },
  {
    icon: Check,
    text: "Join our Slack channel for quick questions before the meeting",
  },
];

interface BookConfirmedProps {
  bookingData: BookingData;
}

function BookConfirmed({ bookingData }: BookConfirmedProps) {
  const Navigate = useNavigate();
  const bookingDate =
    bookingData.selectedDate?.dateString || "No date selected";
  const bookingTime = bookingData.selectedTime || "No time selected";

  const { elementRef: progressRef, isVisible: progressVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 0,
    });

  const { elementRef: cardRef, isVisible: cardVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 200,
  });

  const handleBackToHome = () => {
    Navigate("/");
  };

  const handleOpenCalendar = () => {
    window.open("https://calendar.google.com", "_blank");
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[oklch(0.15_0.05_260)] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div
          ref={progressRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex items-center justify-center mb-8 sm:mb-10 md:mb-12 px-4 scroll-slide-up",
            progressVisible && "visible"
          )}
        >
          <div className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-white">
                Select Date
              </span>
            </div>
            <div className="w-12 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4 bg-blue-500" />
          </div>

          <div className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-white">
                Select Time
              </span>
            </div>
            <div className="w-12 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4 bg-blue-500" />
          </div>

          <div className="flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-white">
              Confirm
            </span>
          </div>
        </div>

        <div
          ref={cardRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "glass-panel rounded-2xl p-6 sm:p-8 md:p-12 scroll-scale-in",
            cardVisible && "visible"
          )}
        >
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-500 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.6)]">
              <Check className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-3 sm:mb-4 px-4 text-glow animate-gradient-x">
            Booking Confirmed!
          </h1>

          <p className="text-base sm:text-lg text-center text-gray-300 mb-6 sm:mb-8 px-4">
            Your consultation is scheduled for {bookingDate} at {bookingTime}
          </p>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
              <h2 className="text-lg sm:text-xl font-bold text-white">
                What's Next?
              </h2>
            </div>

            <ul className="space-y-3 sm:space-y-4">
              {nextSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={index} className="flex items-start gap-2 sm:gap-3">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">
                      {step.boldText ? (
                        <>
                          {step.text.split(step.boldText)[0]}
                          <strong className="text-white">{step.boldText}</strong>
                          {step.text.split(step.boldText)[1]}
                        </>
                      ) : (
                        step.text
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button
              onClick={handleBackToHome}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-3xl py-4 sm:py-5 md:py-6 text-sm sm:text-base md:text-lg font-semibold border-none shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all duration-300 primary-button hover:scale-105"
            >
              Back to Home
            </Button>
            <Button
              onClick={handleOpenCalendar}
              variant="outline"
              className="flex-1 bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white rounded-3xl py-4 sm:py-5 md:py-6 text-sm sm:text-base md:text-lg font-semibold flex items-center justify-center gap-2 backdrop-blur-sm glass-button hover:scale-105 transition-all duration-300"
            >
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Open Google Calendar</span>
              <span className="sm:hidden">Open Calendar</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookConfirmed;
