'use client'

import { motion } from "framer-motion";
import { useState } from "react";

const photos = [
  { id: 1, src: "/assets/gallery/IDN-Live-PAP.webp", title: "IDN Live PAP" },
  { id: 2, src: "/assets/gallery/With-His-Friend.webp", title: "With 13th Gen Friend" },
  { id: 3, src: "/assets/gallery/Theater Debut.webp", title: "Theater Debut" },
  { id: 4, src: "/assets/gallery/Jemima-In-Thai.webp", title: "On Holidays" },
  { id: 5, src: "/assets/gallery/Jemima-Photobook.webp", title: "The First Snow Photobook" },
];

export default function ActiveGallery() {
  const [activeIndex, setActiveIndex] = useState<number>(2);

  
  const spacing = 240; // Jarak antar pusat kartu (pixel)
  const sideScale = 0.75; // Skala kartu yang tidak aktif
 

  return (
    <section id="gallery-section" className="w-full py-32 bg-white overflow-hidden flex flex-col items-center" aria-label="Galeri Jemima">
      <div className="mb-20 text-center" >
        <h2 className="font-serif text-4xl text-dark-indigo">Jemima's Gallery</h2>
        <p className="text-gray-400 text-xs tracking-[0.3em] mt-3 uppercase">Click a moment to focus</p>
      </div>

      <div className="relative flex items-center justify-center w-full h-113">
        {photos.map((photo, index) => {
          const isActive = index === activeIndex;
          const distanceFromActive = index - activeIndex;
          
          return (
            <motion.div
              key={photo.id}
              onClick={() => setActiveIndex(index)}
              initial={false}
              animate={{
                // Jarak horizontal antar card
                x: distanceFromActive * spacing,
                
                // Efek kedalaman (semakin jauh dari center, semakin kecil & turun sedikit)
                scale: isActive ? 1.15 : sideScale,
                y: isActive ? 0 : 20, 
                
                // Pengaturan tumpukan (Layering)
                zIndex: 20 - Math.abs(distanceFromActive),
                opacity: isActive ? 1 : 0.5,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30
              }}
              className="absolute cursor-pointer"
            >
              <div className={`
                relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-700
                ${isActive ? 'ring-[6px] ring-dark-indigo/10' : 'filter blur-[1px] grayscale'}
              `}>
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-52 h-72 md:w-64 md:h-96 object-cover pointer-events-none"
                />
                
                {/* Overlay Caption (Hanya muncul saat aktif) */}
                {isActive && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-linear-to-t from-dark-indigo/90 via-transparent to-transparent flex flex-col justify-end p-6 text-white"
                  >
                    <p className="text-lg font-serif italic">{photo.title}</p>
                    <p className="text-[10px] tracking-widest opacity-70 uppercase mt-1">Jemima Evodie • Trainee</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pagination Dots (Optional, biar user tau ada berapa foto) */}
      <div className="flex gap-3 mt-12">
        {photos.map((_, i) => (
          <div 
            key={i}
            className={`h-1.5 transition-all duration-300 rounded-full ${i === activeIndex ? 'w-8 bg-dark-indigo' : 'w-2 bg-gray-200'}`}
            onClick={():void=>{setActiveIndex(i)}}
          />
        ))}
      </div>
    </section>
  );
}