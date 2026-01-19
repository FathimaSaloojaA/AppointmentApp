import { services } from "../data/mockData";
import ServiceCard from "./ServiceCard";
import { BriefcaseMedical } from "lucide-react";
import { motion } from "framer-motion";

const ServiceList = () => {
  return (
    <section className="space-y-6">
      
      
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30">
          <BriefcaseMedical className="text-emerald-400" size={22} />
        </div>
        <h2 className="text-xl font-semibold tracking-wide text-gray-100">
          Select a Service
        </h2>
      </div>

    
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </motion.div>
    </section>
  );
};

export default ServiceList;
