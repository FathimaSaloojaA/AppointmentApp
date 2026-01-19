import { useBooking } from "../context/BookingContext";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CalendarDays } from "lucide-react";
import { motion } from "framer-motion";

const DateSelector = () => {
  const { selectedService, selectedDate, setSelectedDate, setSelectedSlot } =
    useBooking();

 
  const selected = selectedDate ? new Date(selectedDate) : null;

 
  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 7);

  const handleChange = (date) => {
    setSelectedDate(date.toISOString().split("T")[0]);
    setSelectedSlot(null);
  };

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30">
          <CalendarDays className="text-emerald-400" size={22} />
        </div>
        <h2 className="text-xl font-semibold text-gray-100">
          Select Date
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className={`relative max-w-xs rounded-2xl p-2
          bg-zinc-900 border border-zinc-700`}
      >
        <DatePicker
          selected={selected}
          onChange={handleChange}
          minDate={today}
          maxDate={maxDate}
          disabled={!selectedService}
          placeholderText="Pick a date"
          className={`w-full rounded-xl px-4 py-3 bg-zinc-900 text-gray-100 border border-zinc-700
            focus:outline-none focus:ring-2 focus:ring-emerald-500
            transition
            ${!selectedService ? "opacity-60 cursor-not-allowed" : "hover:border-emerald-400"}`}
          calendarClassName="bg-zinc-900 border border-emerald-500 rounded-2xl p-2 text-gray-100 shadow-lg"
          dayClassName={(date) => {
            const isSelected =
              selected && date.toDateString() === selected.toDateString();
            const isDisabled = date < today || date > maxDate;
            return `
              px-3 py-2 rounded-full m-1 transition
              ${isSelected ? "bg-emerald-500 text-black" : ""}
              ${isDisabled ? "text-gray-500 opacity-50" : "hover:bg-emerald-500/20"}
            `;
          }}
        />
      </motion.div>

      {!selectedService && (
        <p className="text-gray-400 mt-1 text-sm flex items-center gap-1">
          <CalendarDays size={14} />
          Please select a service first
        </p>
      )}
    </section>
  );
};

export default DateSelector;
