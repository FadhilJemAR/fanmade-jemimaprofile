export default function HeroSection() {
  return (
    <section id="hero-section" className="w-full relative flex h-60">
      <div className="z-6 w-30 shrink-0">
        <img
          src="/assets/Hero-Jemima-1.webp"
          className="w-45 h-60 object-cover  absolute left-1 bottom-0"
        />
      </div>
      <div className="grow flex items-end overflow-clip relative after:content-[''] after:border-b-[#070227]/90 after:border-b-240 after:border-l-transparent after:border-l-75 after:absolute after:z-3 after:right-0 after:left-0">
        <img
          src="/assets/Hero-Jemima-3.webp"
          className=" h-60 translate-x-10 z-2"
        />
        <img
          src="/assets/Hero-Jemima-4.webp"
          className=" h-70 -translate-x-15 -translate-y-"
        />
        <img
          src="/assets/Hero-Jemima-2.webp"
          className="h-60 -translate-x-45 z-2"
        />
        <div className="absolute w-full bottom-0 h-45 z-4 bg-linear-to-t from-white/42 to-transparent">
          <div className="flex justify-center items-center h-full absolute -top-5">
            {/* Perbesar h-10 ke h-full agar teks 9xl/6xl punya ruang bernapas */}
            <svg
              viewBox="0 0 700 200"
              className="w-full max-w-lg h-full font-bold uppercase tracking-widest"
            >
              {/* M 100,150  -> Titik awal (Kiri)
        Q 350,80   -> Titik kontrol (Tengah). 
                      350 adalah setengah dari 700 (center). 
                      80 adalah tinggi lengkung (makin besar angka ini, makin landai).
        600,150    -> Titik akhir (Kanan)
      */}
              <path
                id="curvePath"
                d="M100,150 Q350,120 600,150"
                fill="transparent"
              />

              <text className="fill-white text-5xl font-waffle">
                <textPath
                  xlinkHref="#curvePath"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  Jemima Evodie
                </textPath>
              </text>
            </svg>
          </div>
          <div className="flex  h-full absolute top-2 left-0">
            {/* Perbesar h-10 ke h-full agar teks 9xl/6xl punya ruang bernapas */}
            <svg
              viewBox="0 0 700 200"
              className="w-full max-w-lg h-full font-bold uppercase tracking-widest"
            >

              <path
                id="curvePath"
                d="M100,150 Q350,120 600,150"
                fill="transparent"
              />

              <text className="fill-white text-4xl font-waffle">
                <textPath
                  xlinkHref="#curvePath"
                  startOffset="35%"
                  textAnchor="middle"
                >
                  "CI LUK BA!"
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
