import { motion } from "framer-motion";


export default function Footer() {
  const socialLinks = [
    { name: "Twitter", icon:<img src="/assets/logo/X.svg" className="w-8 h-8"/>, href: "https://x.com/JE_JemimaJKT48" },
    { name: "Instagram", icon:<img src="/assets/logo/Instagram.svg" className="w-8 h-8"/>, href: "https://www.instagram.com/jemima.jkt48?igsh=MTkyY2xjMjRnY2dyeg==" },
    { name: "TikTok", icon: <img src="/assets/logo/Tiktok.svg" className="w-8 h-8"/>, href: "https://www.tiktok.com/@jkt48.jemima?_r=1&_t=ZS-9548s69PJ4x" },
    { name: "Threads", icon: <img src="/assets/logo/Threads.svg" className="w-8 h-8"/>, href: "https://www.threads.com/@jemima.jkt48" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-dark-indigo text-white py-16 px-6 relative overflow-hidden"
      aria-label="Footer dengan tautan media sosial dan navigasi cepat"
    >
      {/* Background Pattern (Opsional, biar gak terlalu polos) */}
      <div 
        className="absolute inset-0 opacity-10 bg-[url('/assets/footer-pattern.webp')] bg-repeat" 
        style={{ backgroundSize: '200px' }} 
      />

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10">
          
          {/* Logo / Nama Fanbase */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-3xl md:text-4xl italic text-white/95">
              Jemima Evodie
            </h3>
            <p className="text-white/60 text-sm mt-2 tracking-wide uppercase">
              Creative Fanmade
            </p>
          </div>

          {/* Navigasi Cepat (Opsional) */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-white/80 mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-center md:text-left">
              <li><a href="#hero-section" className="text-white/70 hover:text-white transition-colors duration-300">Home</a></li>
              <li><a href="#about-section" className="text-white/70 hover:text-white transition-colors duration-300">About Jemima</a></li>
              <li><a href="#recap-section" className="text-white/70 hover:text-white transition-colors duration-300">Activity Recap</a></li>
              <li><a href="#gallery-section" className="text-white/70 hover:text-white transition-colors duration-300">Gallery</a></li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-white/80 mb-4 text-lg">Connect with Jemima</h4>
            <div className="flex space-x-6">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.2, color: '#60A5FA' }} // Efek hover: sedikit membesar dan ganti warna
                  className="text-white/70 hover:text-white transition-all duration-300"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

       
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-white/40 text-xs">
          <p> {new Date().getFullYear()} Created By FadhilJCode.</p>
          <p className="mt-1">Handcrafted with <span className="text-red-500">♥</span> for Jemima Evodie JKT48.</p>
        </div>
      </div>
    </motion.footer>
  );
}