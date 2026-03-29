import { motion } from "framer-motion";
export default function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative bg-[url('/assets/Hero-Section-Bg.webp')] bg-no-repeat bg-cover  h-60 bg-top-left xs:h-80 md:h-110 lg:bg-bottom overflow-y-clip scroll-mt-20 "
      aria-label="hero-section"
    >
      <motion.img
        alt="merpati"
        animate={{
          y: [0, -10, 5, 0],
          x: [0, 10, -5, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="h-10 w-10 absolute left-8 top-4 xs:h-15 xs:w-15 xs:left-15  md:w-20 md:h-20 md:top-6"
        src="/assets/Dove.webp"
      ></motion.img>

      <motion.img
        alt="merpati"
        animate={{
          y: [0, -10, 5, 0],
          x: [0, 10, -5, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="h-10 w-10 absolute top-13 left-2 xs:h-15 xs:w-15 xs:top-15  md:w-20 md:h-20 md:top-25"
        src="/assets/Dove.webp"
      ></motion.img>
      <motion.img
        initial={{
          opacity: 0,
          y: 40,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        alt="Jemima Evodie"
        transition={{
          duration: 1,
          type: "spring",
          stiffness: 40,
          ease: "easeInOut",
        }}
        className="absolute object-cover  bottom-0 left-0 w-40 h-55 xs:w-55 xs:h-70 md:w-70 md:h-85 lg:w-85  lg:h-100 xl:w-100 xl:h-115"
        src="/assets/Hero-Jemima.webp"
      />
    </section>
  );
}
