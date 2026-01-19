import { createContext,useContext,useEffect,useState } from "react";
import toast from "react-hot-toast";
import { preBookedSlots } from "../data/mockData";

const BookingContext = createContext()

export const BookingProvider = ({ children }) => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const [bookedSlots, setBookedSlots] = useState(() => {
    const saved = localStorage.getItem("bookedSlots");
    return saved ? JSON.parse(saved) : preBookedSlots;
  });

  useEffect(() => {
    localStorage.setItem("bookedSlots", JSON.stringify(bookedSlots));
  }, [bookedSlots]);

  const confirmBooking = () => {
    if (!selectedService || !selectedDate || !selectedSlot) {
      toast.error("Please complete all selections");
      return;
    }

    setBookedSlots((prev) => ({
      ...prev,
      [selectedDate]: [...(prev[selectedDate] || []), selectedSlot],
    }));

    toast.success("Appointment booked successfully!");

    setSelectedService(null);
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedService,
        setSelectedService,
        selectedDate,
        setSelectedDate,
        selectedSlot,
        setSelectedSlot,
        bookedSlots,
        confirmBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);