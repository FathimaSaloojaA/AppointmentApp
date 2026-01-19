import Header from "./components/Header";
import ServiceList from "./components/ServiceList";
import DateSelector from "./components/DateSelector";
import TimeSlotGrid from "./components/TimeSlotGrid";
import BookingSummary from "./components/BookingSummary";
import { Toaster } from "react-hot-toast";
import { CheckCircle, XCircle, Info } from "lucide-react";
import BackgroundAnimation from "./components/BackgroundAnimation";

const App = () => (
  <>
  <BackgroundAnimation />
    {/* Global Toasts */}
    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 4000,
        style: {
          fontFamily: "Plus Jakarta Sans, sans-serif",
        },
      }}
    >
      {(t) => {
        
        const type = t.type;
        let icon, bgClass;

        switch (type) {
          case "success":
            icon = <CheckCircle className="text-black" size={20} />;
            bgClass = "bg-gradient-to-r from-emerald-500 via-gold-400 to-emerald-600";
            break;
          case "error":
            icon = <XCircle className="text-white" size={20} />;
            bgClass = "bg-red-600";
            break;
          default:
            icon = <Info className="text-white" size={20} />;
            bgClass = "bg-gray-700";
        }

        return (
          <div
            className={`
              ${bgClass} 
              px-4 py-3 flex items-center gap-3 shadow-lg rounded-xl
              max-w-sm w-full
              animate-enter transition-all duration-300
              ${!t.visible ? "animate-leave" : ""}
            `}
          >
            {icon}
            <div className="flex flex-col text-sm text-black font-semibold">
              {t.message}
            </div>
          </div>
        );
      }}
    </Toaster>

    <Header />

    <main className="max-w-6xl mx-auto px-4 py-8 grid gap-10 fade-in">
      <ServiceList />
      <DateSelector />
      <TimeSlotGrid />
      <BookingSummary />
    </main>
  </>
);

export default App;
