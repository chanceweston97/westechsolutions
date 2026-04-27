import { useState } from "react";
import { Clock, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { submitBooking } from "@/lib/submitBooking";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

const timeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
];

interface BookTimeProps {
  selectedDate: {
    day: number;
    month: number;
    year: number;
    dateString: string;
  } | null;
  selectedTime: string;
  onTimeAndFormSubmit: (
    time: string,
    name: string,
    email: string,
    message: string
  ) => void;
  onBackToDate: () => void;
}

function BookTime({
  selectedDate,
  selectedTime: initialTime,
  onTimeAndFormSubmit,
  onBackToDate,
}: BookTimeProps) {
  const [selectedTime, setSelectedTime] = useState<string>(
    initialTime || "10:00 AM"
  );
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { elementRef: progressRef, isVisible: progressVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 0,
    });

  const { elementRef: leftCardRef, isVisible: leftCardVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 200,
    });

  const { elementRef: rightCardRef, isVisible: rightCardVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 300,
    });

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
    setSubmitError(null);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    if (!selectedDate) {
      setSubmitError("Please go back and select a date.");
      return;
    }
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await submitBooking({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
        dateString: selectedDate.dateString,
        time: selectedTime,
      });
      onTimeAndFormSubmit(
        selectedTime,
        formData.name.trim(),
        formData.email.trim(),
        formData.message.trim()
      );
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[oklch(0.15_0.05_260)] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          ref={progressRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex items-center justify-center mb-8 sm:mb-10 md:mb-12 px-4 scroll-slide-up",
            progressVisible && "visible"
          )}
        >
          <div className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-white">
                Select Date
              </span>
            </div>
            <div className="w-12 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4 bg-blue-600" />
          </div>

          <div className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-600 flex items-center justify-center font-semibold text-white text-sm sm:text-base">
                2
              </div>
              <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-white">
                Select Time
              </span>
            </div>
            <div className="w-12 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4 bg-white/20" />
          </div>

          <div className="flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center font-semibold text-white/50 text-sm sm:text-base">
              3
            </div>
            <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-white/50">
              Confirm
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div
            ref={leftCardRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "glass-panel rounded-2xl p-6 sm:p-8 scroll-slide-left border-white/10",
              leftCardVisible && "visible"
            )}
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Select Time
              </h2>
            </div>
            <p className="text-blue-200/70 text-xs sm:text-sm mb-4 sm:mb-6">
              {selectedDate?.dateString || "No date selected"}
            </p>

            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-6">
              {timeSlots.map((time) => (
                <button
                  type="button"
                  key={time}
                  disabled={isSubmitting}
                  onClick={() => handleTimeSelect(time)}
                  className={cn(
                    "py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base hover:scale-105",
                    selectedTime === time
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 ring-2 ring-blue-400/50"
                      : "bg-white/5 hover:bg-white/10 text-blue-100 border border-white/5 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10"
                  )}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="text-center">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={onBackToDate}
                className="text-blue-400 text-xs sm:text-sm hover:underline hover:text-blue-300 transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                ← Change Date
              </button>
            </div>
          </div>

          <div
            ref={rightCardRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "glass-panel rounded-2xl p-6 sm:p-8 scroll-slide-right border-white/10",
              rightCardVisible && "visible"
            )}
          >
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">
              Your Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-semibold text-white mb-1 sm:mb-2"
                >
                  Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  placeholder="John Doe"
                  className={cn(
                    "w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all duration-300 text-sm sm:text-base",
                    errors.name
                      ? "border-red-500"
                      : "border-white/10 focus:border-blue-500"
                  )}
                />
                {errors.name && (
                  <p className="mt-1 text-xs sm:text-sm text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm font-semibold text-white mb-1 sm:mb-2"
                >
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  placeholder="john@example.com"
                  className={cn(
                    "w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all duration-300 text-sm sm:text-base",
                    errors.email
                      ? "border-red-500"
                      : "border-white/10 focus:border-blue-500"
                  )}
                />
                {errors.email && (
                  <p className="mt-1 text-xs sm:text-sm text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-semibold text-white mb-1 sm:mb-2"
                >
                  What would you like to discuss?
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  placeholder="Tell us about your project..."
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 focus:bg-white/10 transition-all duration-300 resize-none text-sm sm:text-base disabled:opacity-50"
                />
              </div>

              {submitError && (
                <p
                  className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2"
                  role="alert"
                >
                  {submitError}
                </p>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-4 sm:py-5 md:py-6 text-sm sm:text-base md:text-lg font-semibold shadow-lg shadow-blue-500/20 border-none primary-button hover:scale-105 transition-all duration-300 disabled:opacity-60 disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center justify-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                    Sending…
                  </span>
                ) : (
                  "Confirm Booking"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookTime;
