import { Menu, Origami } from "lucide-react";

export default function Header(){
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
                    <li className="hover:scale-110 hover:cursor-pointer duration-200"><a className="px-4 py-2 text-white bg-black ">Galeri</a></li>
                    {['Tentang','Rekap','Media'].map((value:string,index:number)=>(
                      <li key={index} className=" relative hover:cursor-pointer after:content-[''] after:left-0 after:-bottom-1 after:w-0 after:absolute after:h-0.5 after:bg-black hover:after:w-full after:duration-200 after:ease-in-out "><a>{value}</a></li>
                    ))}
                   
                </ul>
            </nav>
        </header>
    )
}