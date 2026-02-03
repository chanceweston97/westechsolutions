import { useState } from "react";
import { Clock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      onTimeAndFormSubmit(
        selectedTime,
        formData.name,
        formData.email,
        formData.message
      );
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50/30 to-white">
      <div className="max-w-6xl mx-auto">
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
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-linear-to-br from-[#6366F1] to-[#818CF8] flex items-center justify-center font-semibold text-white text-sm sm:text-base">
                2
              </div>
              <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-[#0F172A]">
                Select Time
              </span>
            </div>
            <div className="w-12 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4 bg-gray-300" />
          </div>

          <div className="flex flex-col items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-500 text-sm sm:text-base">
              3
            </div>
            <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-gray-400">
              Confirm
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div
            ref={leftCardRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "bg-purple-50 rounded-2xl shadow-lg p-6 sm:p-8 scroll-slide-left",
              leftCardVisible && "visible"
            )}
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-[#6366F1]" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                Select Time
              </h2>
            </div>
            <p className="text-gray-600 text-xs sm:text-sm mb-4 sm:mb-6">
              {selectedDate?.dateString || "No date selected"}
            </p>

            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-6">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => handleTimeSelect(time)}
                  className={cn(
                    "py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-medium transition-all text-sm sm:text-base",
                    selectedTime === time
                      ? "bg-linear-to-r from-[#6366F1] to-[#818CF8] text-white shadow-md"
                      : "bg-white hover:bg-purple-100 text-[#0F172A]"
                  )}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={onBackToDate}
                className="text-[#6366F1] text-xs sm:text-sm hover:underline"
              >
                ← Change Date
              </button>
            </div>
          </div>

          <div
            ref={rightCardRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "bg-purple-50 rounded-2xl shadow-lg p-6 sm:p-8 scroll-slide-right",
              rightCardVisible && "visible"
            )}
          >
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4 sm:mb-6">
              Your Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-semibold text-[#0F172A] mb-1 sm:mb-2"
                >
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={cn(
                    "w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base",
                    errors.name
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {errors.name && (
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm font-semibold text-[#0F172A] mb-1 sm:mb-2"
                >
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className={cn(
                    "w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base",
                    errors.email
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {errors.email && (
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-semibold text-[#0F172A] mb-1 sm:mb-2"
                >
                  What would you like to discuss?
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project..."
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all resize-none text-sm sm:text-base"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:opacity-90 text-white rounded-3xl py-4 sm:py-5 md:py-6 text-sm sm:text-base md:text-lg font-semibold shadow-lg"
              >
                Confirm Booking
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookTime;
