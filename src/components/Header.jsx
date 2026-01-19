import { UserCircle2, CalendarDays } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/50 border-b border-emerald-900/40">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        
        
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-lg">
            <CalendarDays className="text-black" size={22} />
          </div>
          <h1 className="text-lg sm:text-xl font-semibold tracking-wide">
            <span className="text-emerald-400">Appointment</span>{" "}
            <span className="text-gold-400">Booking</span>
          </h1>
        </div>

       
        <div className="flex items-center gap-2 cursor-pointer group">
          <UserCircle2
            size={34}
            className="text-gray-300 group-hover:text-emerald-400 transition"
          />
          <span className="hidden sm:block text-sm text-gray-400 group-hover:text-gray-200 transition">
            Guest
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
