import { useState } from "react";
import BookDate from "./components/bookDate";
import BookTime from "./components/bookTime";
import BookConfirmed from "./components/bookConfirmed";
import BookHero from "./components/bookHero";

export interface BookingData {
  selectedDate: {
    day: number;
    month: number;
    year: number;
    dateString: string;
  } | null;
  selectedTime: string;
  name: string;
  email: string;
  message: string;
}

type BookingStep = "date" | "time" | "confirmed";

function Book() {
  const [currentStep, setCurrentStep] = useState<BookingStep>("date");
  const [bookingData, setBookingData] = useState<BookingData>({
    selectedDate: null,
    selectedTime: "",
    name: "",
    email: "",
    message: "",
  });

  const handleDateSelect = (day: number, month: number, year: number) => {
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
    const dayNames = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const date = new Date(year, month, day);
    const dateString = `${dayNames[date.getDay()]}, ${
      monthNames[month]
    } ${day}, ${year}`;

    setBookingData((prev) => ({
      ...prev,
      selectedDate: { day, month, year, dateString },
    }));
    setCurrentStep("time");
  };

  const handleTimeAndFormSubmit = (
    time: string,
    name: string,
    email: string,
    message: string
  ) => {
    setBookingData((prev) => ({
      ...prev,
      selectedTime: time,
      name,
      email,
      message,
    }));
    setCurrentStep("confirmed");
  };

  const handleBackToDate = () => {
    setCurrentStep("date");
  };

  return (
    <div>
        <BookHero />
      {currentStep === "date" && (
        <BookDate
          selectedDate={bookingData.selectedDate}
          onDateSelect={handleDateSelect}
        />
      )}
      {currentStep === "time" && (
        <BookTime
          selectedDate={bookingData.selectedDate}
          selectedTime={bookingData.selectedTime}
          onTimeAndFormSubmit={handleTimeAndFormSubmit}
          onBackToDate={handleBackToDate}
        />
      )}
      {currentStep === "confirmed" && (
        <BookConfirmed bookingData={bookingData} />
      )}
    </div>
  );
}

export default Book;
