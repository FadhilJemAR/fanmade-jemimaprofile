export default function HeroSection() {
  return (
    <section id="hero-section" className="relative bg-[url(./assets/Hero-Jemima.webp)] bg-no-repeat bg-cover  h-60 bg-top-left xs:h-80 md:h-120 lg:bg-bottom "> 
       <img className="absolute object-cover  bottom-0 left-0 w-40 h-55 xs:w-55 xs:h-70 md:w-70 md:h-85 lg:w-85 lg:h-100" src="/assets/Hero-Jemima-1.webp" />
    </section>
  );
}
