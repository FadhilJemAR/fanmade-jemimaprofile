import { Menu, Origami } from "lucide-react";

export default function Header(){
    
    const navs = [
        {label:'Galeri',href:'#gallery-section',isPrime:true},
        {label:'Tentang',href:'#about-section',isPrime:false},
        {label:'Rekap',href:'#recap-section',isPrime:false},
    ]

    return(
        <header className="sticky top-0 py-5 px-6 w-full flex justify-between items-center z-99 bg-white">
            <div aria-label="Judul" className="flex items-center gap-2 ">
                <Origami size={30}/>
                <h1 className="font-serif font-semibold">Jemima Evodie</h1>
            </div>
            <button className="flex flex-col justify-around md:hidden">
              <Menu size={25}/>
            </button>
            <nav className="hidden md:block md:text-sm md:font-waffle md:mr-10">
                <ul className="flex gap-x-5">
                    {navs.map((nav,index:number)=>(
                        <li key={index} className={`
                            ${nav.isPrime?"hover:scale-110 hover:cursor-pointer duration-20":"relative hover:cursor-pointer after:content-[''] after:left-0 after:-bottom-1 after:w-0 after:absolute after:h-0.5 after:bg-black hover:after:w-full after:duration-200 after:ease-in-out "}`}><a className={`${nav.isPrime?"px-4 py-2 text-white bg-black":""} `} href={nav.href}>{nav.label}</a></li>
                    ))}       
                </ul>
            </nav>
        </header>
    )
}