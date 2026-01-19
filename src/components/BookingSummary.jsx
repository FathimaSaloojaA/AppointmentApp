import { useBooking } from "../context/BookingContext";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const BookingSummary = () => {
  const { selectedService, selectedDate, selectedSlot, confirmBooking } =
    useBooking();

  return (
    <motion.section
      className="p-5 rounded-2xl border border-emerald-700 bg-zinc-900 max-w-md"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-100 flex items-center gap-2">
        Booking Summary
      </h2>

      {!selectedService ? (
        <p className="text-gray-400 italic">No booking details selected</p>
      ) : (
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="text-gray-200">
              <span className="font-semibold">Service:</span> {selectedService.name}
            </p>
            <p className="text-gray-200">
              <span className="font-semibold">Date:</span> {selectedDate}
            </p>
            <p className="text-gray-200">
              <span className="font-semibold">Time:</span> {selectedSlot}
            </p>
            <p className="text-gray-200">
              <span className="font-semibold">Duration:</span> {selectedService.duration} mins
            </p>
          </div>

          <p className="text-amber-400 text-lg font-bold">
            Total: ₹{selectedService.price}
          </p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={confirmBooking}
            className="w-full py-3 bg-emerald-500 text-black font-semibold rounded-xl shadow-md hover:shadow-lg transition"
          >
            <div className="flex items-center justify-center gap-2">
              <CheckCircle size={20} />
              Confirm Booking
            </div>
          </motion.button>
        </div>
      )}
    </motion.section>
  );
};

export default BookingSummary;
