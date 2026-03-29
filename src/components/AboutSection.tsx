'use client'

import { useTransform, useScroll, motion, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function AboutSection() {
  const ref = useRef<HTMLElement | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"] 
  });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const screenWidth = window.innerWidth;
  const xLeftCurtain = useSpring(useTransform(scrollYProgress, [0, 0.4], [0, screenWidth>900?-170 :-100]), springConfig);
  const xRightCurtain = useSpring(useTransform(scrollYProgress, [0, 0.4], [0, screenWidth>900?170 :100]), springConfig);
  const yJemima = useSpring(useTransform(scrollYProgress, [0.1, 0.5], [150, 0]), springConfig);

  return (
    <section 
      ref={ref} 
      className="w-full py-20 px-5 overflow-hidden relative bg-white min-h-screen flex flex-col items-center "
      id='about-section'
      aria-label="Bagian tentang Jemima Evodie"
    >
      <motion.img 
        src="/assets/Left-Curtain.webp" 
        style={{ x: xLeftCurtain }} 
        className="absolute top-0 left-0 z-30 h-1/3 w-1/2 xs:h-1/2 object-cover object-right pointer-events-none " 
      />
      <motion.img 
        src="/assets/Right-Curtain.webp" 
        style={{ x: xRightCurtain }} 
         className="absolute top-0 right-0 z-30 h-1/3 w-1/2 xs:h-1/2  object-cover object-right pointer-events-none " 
      />

      <div className='flex justify-center font-serif text-3xl md:text-5xl tracking-widest z-1 mt-10'>
         <h2>About</h2>
      </div>
      <div className="relative z-10 mt-10">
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

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-0 mt-12 flex flex-col items-center text-center max-w-xl"
      >
        <h3 className="font-serif text-3xl md:text-5xl text-gray-900 mb-6 uppercase tracking-widest" >
          Jemima Evodie 
        </h3>
        <div className="h-0.5 w-20 bg-dark-indigo mb-6" />
        <p className="text-gray-600 leading-relaxed text-lg px-4" aria-label='Jikoshukai Jemima'>
          "Merpati yang selalu membawa kejutan disetiap penampilanku"
        </p>
        <span className="mt-4 text-sm text-gray-400 font-medium">
          GEN 13 • TRAINEE
        </span>
        <p className='text-justify mt-2' aria-label='Deskripsi Jemima'>
          Bagaikan merpati yang mulai mengepakkan sayapnya, <b>Jemima Evodie Maira Lijaya</b> trainee yang lahir di <b>Lombok, Nusa Tenggara Barat, 9 November 2009</b> hadir sebagai warna baru di cakrawala JKT48. Sebagai bagian dari Generasi 13, ia membawa ketulusan dan semangat muda yang siap terbang tinggi melampaui mimpi. Saksikan awal dari perjalanan sang bintang muda yang siap memikat hati dengan senyum tulusnya.
        </p>
      </motion.div>
    </section>
  );
}