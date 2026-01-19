import { useBooking } from "../context/BookingContext";
import { WORKING_HOURS } from "../data/mockData";
import { generateTimeSlots } from "../utils/slotUtils";
import { motion } from "framer-motion";
import { XCircle } from "lucide-react";

const TimeSlotGrid = () => {
  const {
    selectedDate,
    selectedService,
    selectedSlot,
    setSelectedSlot,
    bookedSlots,
  } = useBooking();

  if (!selectedService || !selectedDate)
    return (
      <p className="text-gray-400 italic mt-2">
        Select service & date first
      </p>
    );

  const slots = generateTimeSlots(WORKING_HOURS.start, WORKING_HOURS.end);
  const unavailable = bookedSlots[selectedDate] || [];

  if (slots.length === unavailable.length)
    return (
      <div className="flex items-center gap-2 text-gray-400 mt-2">
        <XCircle size={20} />
        <span className="italic">No slots available for this day</span>
      </div>
    );

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-gray-100">Select Time Slot</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {slots.map((slot) => {
          const disabled = unavailable.includes(slot);
          const isSelected = selectedSlot === slot;

          return (
            <motion.button
              key={slot}
              disabled={disabled}
              onClick={() => setSelectedSlot(slot)}
              whileHover={!disabled ? { scale: 1.05 } : {}}
              whileTap={!disabled ? { scale: 0.95 } : {}}
              className={`
                py-2 px-3 rounded-full font-medium text-sm transition
                border
                ${
                  isSelected
                    ? "bg-emerald-500 text-black border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                    : disabled
                    ? "bg-zinc-800 text-gray-500 border-zinc-700 cursor-not-allowed opacity-50"
                    : "bg-zinc-900 text-gray-100 border-zinc-700 hover:border-emerald-400 hover:bg-emerald-500/10"
                }
              `}
            >
              {slot}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};

export default TimeSlotGrid;
