import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Komponen Kecil buat Angka yang Jalan
const StatNumber = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 1; // detik
      const increment = value / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref} className="text-white">{displayValue}</span>;
};

export default function RecapSection() {
  const stats = [
    { label: "Theater Shows", value: 24, icon: <img  src="/assets/logo/JKT48.svg" alt="JKT48 Logo" className="h-12 w-12 object-cover " />, color: "bg-blue-500" },
    { label: "IDN Live", value: 42, icon: <img  src="/assets/logo/IDN.svg" alt="IDN Logo" className="h-12 w-12 object-cover " />, color: "bg-red-500" },
    { label: "Showroom", value: 18, icon: <img  src="/assets/logo/Showroom.svg" alt="Showroom Logo" className="h-12 w-12 object-cover " />, color: "bg-purple-500" },
  ];

  return (
    <section id="recap-section" className="w-full pt-20 bg-[url('/assets/Recap-Section-Bg.webp')]  bg-fixed bg-center  bg-no-repeat relative " aria-label="Bagian rekap aktivitas Jemima">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl mb-4 text-white">Activity Recap</h2>
          <p className=" text-sm tracking-[0.2em] uppercase text-white">Jemima Evodie Journey</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 " aria-label="List rekap jemima evodie">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative group p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center text-center"
              aria-label={item.label}
            >
              {/* Icon Glow Effect */}
              <div className={`rounded-full ${item.color} mb-6 shadow-lg shadow-white/5 group-hover:scale-110 transition-transform duration-300 h-12 w-12 relative overflow-hidden`}>
                {item.icon}
              </div>

              <h3 className="text-4xl md:text-5xl font-black mb-2 flex items-center gap-1">
                <StatNumber value={item.value} />
                <span className="text-xl text-white/70">+</span>
              </h3>
              
              <p className="text-white/60 font-medium tracking-wide uppercase text-xs">
                {item.label}
              </p>

              {/* Decorative line */}
              <div className="mt-6 w-10 h-0.5 bg-white/10 group-hover:w-20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Info Tambahan */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-12 text-white/20 text-xs italic"
        >
          *Data terakhir diperbarui: Maret 2026
        </motion.p>
      </div>
    </section>
  );
}