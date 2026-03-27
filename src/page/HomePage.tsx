import AboutSection from "../components/AboutSection";
import HeroSection from "../components/HeroSection";

export default function HomePage(){
    return(
       <main>
         <HeroSection/>
          <div className="w-full h-20 bg-dark-indigo"></div>
         <AboutSection/>
       </main>
    )
}