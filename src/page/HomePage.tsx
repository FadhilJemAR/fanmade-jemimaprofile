import AboutSection from "../components/AboutSection";
import GallerySection from "../components/GallerySection";
import HeroSection from "../components/HeroSection";
import RecapSection from "../components/RecapSection";

export default function HomePage(){
    return(
       <main aria-label="Konten utama halaman profil Jemima">
         <HeroSection/>
         <div className="w-full h-15 bg-dark-indigo"></div>
         <AboutSection/>
         <div className="w-full h-20 bg-dark-indigo"></div>
         <RecapSection/>
         <GallerySection/>
       </main>
    )
}