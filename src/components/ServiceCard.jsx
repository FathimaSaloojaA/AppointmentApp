import { useBooking } from "../context/BookingContext";
import { Clock, IndianRupee, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const ServiceCard = ({ service }) => {
  const {
    selectedService,
    setSelectedService,
    setSelectedDate,
    setSelectedSlot,
  } = useBooking();

  const isSelected = selectedService?.id === service.id;

  const handleClick = () => {
    setSelectedService(service);
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  return (
    <motion.div
      onClick={handleClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative cursor-pointer rounded-2xl p-5 border transition-all
        bg-gradient-to-br from-black via-zinc-900 to-black
        ${
          isSelected
            ? "border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.35)]"
            : "border-zinc-800 hover:border-emerald-700"
        }
      `}
    >
      
      {isSelected && (
        <div className="absolute -top-3 -right-3 bg-emerald-500 text-black px-3 py-1 text-xs font-semibold rounded-full flex items-center gap-1 shadow-lg">
          <CheckCircle2 size={14} />
          Selected
        </div>
      )}

     
      <h3 className="text-lg font-semibold text-gray-100 mb-2">
        {service.name}
      </h3>

     
      <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
        <div className="flex items-center gap-1">
          <Clock size={16} className="text-emerald-400" />
          {service.duration} mins
        </div>
        <div className="flex items-center gap-1 font-semibold text-gold-400">
          <IndianRupee size={16} />
          {service.price}
        </div>
      </div>

      
      <button
        className={`
          w-full mt-2 py-2 rounded-xl font-semibold transition
          ${
            isSelected
              ? "bg-emerald-500 text-black"
              : "bg-zinc-800 text-gray-300 hover:bg-emerald-600 hover:text-black"
          }
        `}
      >
        {isSelected ? "Selected" : "Book Now"}
      </button>
    </motion.div>
  );
};

export default ServiceCard;
