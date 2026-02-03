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
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50/30 to-white">
      <div className="max-w-3xl mx-auto">
        <div
          ref={progressRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex items-center justify-center mb-8 sm:mb-10 md:mb-12 px-4 scroll-slide-up",
            progressVisible && "visible"
          )}
        >
          <div className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-linear-to-br from-[#6366F1] to-[#818CF8] flex items-center justify-center">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-[#0F172A]">
                Select Date
              </span>
            </div>
            <div className="w-12 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4 bg-linear-to-r from-[#6366F1] to-[#818CF8]" />
          </div>

          <div className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-linear-to-br from-[#6366F1] to-[#818CF8] flex items-center justify-center">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-[#0F172A]">
                Select Time
              </span>
            </div>
            <div className="w-12 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4 bg-linear-to-r from-[#6366F1] to-[#818CF8]" />
          </div>

          <div className="flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#6366F1] flex items-center justify-center">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-[#0F172A]">
              Confirm
            </span>
          </div>
        </div>

        <div
          ref={cardRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "bg-linear-to-br from-purple-50 via-indigo-50 to-blue-50 rounded-2xl shadow-lg p-6 sm:p-8 md:p-12 scroll-scale-in",
            cardVisible && "visible"
          )}
        >
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-br from-[#6366F1] to-[#818CF8] flex items-center justify-center shadow-lg">
              <Check className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-[#0F172A] mb-3 sm:mb-4 px-4">
            Booking Confirmed!
          </h1>

          <p className="text-base sm:text-lg text-center text-gray-700 mb-6 sm:mb-8 px-4">
            Your consultation is scheduled for {bookingDate} at {bookingTime}
          </p>

          <div className="bg-white/60 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
              <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                What's Next?
              </h2>
            </div>

            <ul className="space-y-3 sm:space-y-4">
              {nextSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={index} className="flex items-start gap-2 sm:gap-3">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-700">
                      {step.boldText ? (
                        <>
                          {step.text.split(step.boldText)[0]}
                          <strong>{step.boldText}</strong>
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
              className="flex-1 bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:opacity-90 text-white rounded-3xl py-4 sm:py-5 md:py-6 text-sm sm:text-base md:text-lg font-semibold"
            >
              Back to Home
            </Button>
            <Button
              onClick={handleOpenCalendar}
              variant="outline"
              className="flex-1 bg-white border border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl py-4 sm:py-5 md:py-6 text-sm sm:text-base md:text-lg font-semibold flex items-center justify-center gap-2"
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
