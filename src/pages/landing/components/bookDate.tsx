import { useState } from "react";
import { Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import React from "react";

interface Step {
  number: number;
  label: string;
  active: boolean;
}

interface BookDateProps {
  selectedDate: {
    day: number;
    month: number;
    year: number;
    dateString: string;
  } | null;
  onDateSelect: (day: number, month: number, year: number) => void;
}

function startOfToday(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function BookDate({ selectedDate, onDateSelect }: BookDateProps) {
  const now = new Date();
  const [currentDate, setCurrentDate] = useState(() => {
    if (selectedDate) {
      return new Date(
        selectedDate.year,
        selectedDate.month,
        selectedDate.day
      );
    }
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const { elementRef: progressRef, isVisible: progressVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 0,
    });

  const { elementRef: calendarRef, isVisible: calendarVisible } =
    useScrollAnimation({
      threshold: 0.2,
      delay: 200,
    });

  const steps: Step[] = [
    { number: 1, label: "Select Date", active: true },
    { number: 2, label: "Select Time", active: false },
    { number: 3, label: "Confirm", active: false },
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const todayStart = startOfToday();
  const canGoToPreviousMonth =
    year > todayStart.getFullYear() ||
    (year === todayStart.getFullYear() && month > todayStart.getMonth());

  const handleDateClick = (day: number) => {
    const picked = new Date(year, month, day);
    if (picked < todayStart) return;
    onDateSelect(day, month, year);
  };

  const handlePreviousMonth = () => {
    const prev = new Date(year, month - 1, 1);
    if (
      prev.getFullYear() < todayStart.getFullYear() ||
      (prev.getFullYear() === todayStart.getFullYear() &&
        prev.getMonth() < todayStart.getMonth())
    ) {
      return;
    }
    setCurrentDate(prev);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[oklch(0.15_0.05_260)] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div
          ref={progressRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex items-center justify-center mb-8 sm:mb-10 md:mb-12 px-4 scroll-slide-up",
            progressVisible && "visible"
          )}
        >
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-semibold transition-colors text-sm sm:text-base",
                    step.active
                      ? "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                      : "bg-white/10 text-gray-400 border border-white/10"
                  )}
                >
                  {step.number}
                </div>
                <span
                  className={cn(
                    "mt-1 sm:mt-2 text-xs sm:text-sm font-medium",
                    step.active ? "text-white" : "text-gray-500"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-12 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4",
                    step.active ? "bg-blue-500" : "bg-white/10"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        <div
          ref={calendarRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "glass-panel rounded-2xl p-4 sm:p-6 md:p-8 scroll-scale-in",
            calendarVisible && "visible"
          )}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-white text-glow">
                Select a Date
              </h2>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
              <button
                type="button"
                onClick={handlePreviousMonth}
                disabled={!canGoToPreviousMonth}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  canGoToPreviousMonth
                    ? "hover:bg-white/10 text-gray-400 hover:text-white"
                    : "text-gray-600 cursor-not-allowed opacity-40"
                )}
                aria-label="Previous month"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <span className="text-sm sm:text-base text-gray-300 font-medium">
                {monthNames[month]} {year}
              </span>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                aria-label="Next month"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          <div className="mb-4 sm:mb-6">
            <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-3 sm:mb-4">
              {dayNames.map((day) => (
                <div
                  key={day}
                  className="text-center font-bold text-xs sm:text-sm text-gray-400 py-1 sm:py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {calendarDays.map((day, index) => {
                if (day === null) {
                  return (
                    <div key={`empty-${index}`} className="h-10 sm:h-12" />
                  );
                }

                const isSelected =
                  selectedDate?.day === day &&
                  selectedDate?.month === month &&
                  selectedDate?.year === year;
                const cellDate = new Date(year, month, day);
                const isPast = cellDate < todayStart;

                return (
                  <button
                    type="button"
                    key={day}
                    disabled={isPast}
                    onClick={() => handleDateClick(day)}
                    className={cn(
                      "h-10 sm:h-12 rounded-lg transition-all font-medium text-sm sm:text-base duration-300",
                      isPast
                        ? "cursor-not-allowed text-gray-600 bg-white/[0.02] border border-white/[0.03]"
                        : isSelected
                          ? "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] scale-105 hover:scale-105"
                          : "bg-white/5 hover:bg-white/10 text-gray-300 border border-white/5 hover:shadow-[0_0_10px_rgba(59,130,246,0.2)] hover:scale-105"
                    )}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-gray-500 text-xs sm:text-sm">
            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-center">
              All times are in your local timezone
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDate;
