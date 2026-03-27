import { Menu, Origami } from "lucide-react";

export default function Header(){
    return(
        <header className="sticky top-0 py-4 px-6 w-full flex justify-between items-center ">
            <div aria-label="Judul" className="flex items-center gap-2 ">
                <Origami size={30}/>
                <h1 className="font-waffle">Jemima Evodie</h1>
            </div>
            <button className="flex flex-col justify-around md:hidden">
              <Menu size={25}/>
            </button>
            <nav className="hidden md:block md:text-sm md:font-waffle md:mr-10">
                <ul className="flex gap-x-5">
                    <li><a className="px-4 py-2 text-white bg-black">Galeri</a></li>
                    <li><a>Tentang</a></li>
                    <li><a>Rekap</a></li>
                    <li><a>Media</a></li>
                </ul>
            </nav>
        </header>
    )
}