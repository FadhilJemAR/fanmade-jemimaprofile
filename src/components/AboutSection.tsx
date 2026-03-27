'use client'

import { useTransform, useScroll, motion, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"] 
  });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  
  const xLeftCurtain = useSpring(useTransform(scrollYProgress, [0, 0.4], [0, -150]), springConfig);
  const xRightCurtain = useSpring(useTransform(scrollYProgress, [0, 0.4], [0, 150]), springConfig);
  const yJemima = useSpring(useTransform(scrollYProgress, [0.1, 0.5], [150, 0]), springConfig);

  return (
    <section 
      ref={ref} 
      className="w-full py-40 px-5 overflow-hidden relative bg-white min-h-screen flex flex-col items-center"
    >
      <motion.img 
        src="/assets/Left-Curtain.webp" 
        style={{ x: xLeftCurtain }} 
        className="absolute -top-2 left-12 z-30 h-1/3 w-1/2 xs:h-1/2 xs:left-0 object-cover object-right pointer-events-none " 
      />
      <motion.img 
        src="/assets/Right-Curtain.webp" 
        style={{ x: xRightCurtain }} 
         className="absolute -top-2 right-12 z-30 h-1/3 w-1/2 xs:h-1/2 xs:right-0 object-cover object-right pointer-events-none " 
      />

     
      <div className="relative z-10">
        <div className="bg-dark-indigo/95 w-48 h-64 sm:w-64 sm:h-80 lg:w-80 lg:h-96 relative overflow-hidden rounded-t-lg shadow-inner">
          <motion.img 
            src="/assets/About-Jemima.webp" 
            style={{ y: yJemima }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-[110%] w-auto object-contain"
            alt="Jemima JKT48"
          />


          <div className="absolute inset-0 bg-linear-to-t from-dark-indigo via-transparent to-transparent opacity-60 z-20 pointer-events-none" />
        </div>

       
      </div>

      {/* Deskripsi Teks - Muncul setelah Jemima kelihatan */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-0 mt-12 flex flex-col items-center text-center max-w-xl"
      >
        <h2 className="font-serif text-3xl md:text-5xl text-gray-900 mb-6 uppercase tracking-widest">
          Jemima Evodie
        </h2>
        <div className="h-0.5 w-20 bg-dark-indigo mb-6" />
        <p className="text-gray-600 leading-relaxed text-lg px-4">
          "Merpati yang selalu membawa kejutan disetiap penampilanku"
        </p>
        <p className="mt-4 text-sm text-gray-400 font-medium">
          GEN 13 • TRAINEE
        </p>
      </motion.div>
    </section>
  );
}