import Image from "next/image";
import NavLink from "../ui/NavLink";
import Button from "../ui/Button";



export default function Header() {
  return (
     <header className="flex items-center justify-between p-4 mb-8 pt-6 gap-2">
        <div className="flex items-center gap-1">
        <Image src="/logo.webp" alt="Logo" width={30} height={40} className="rounded-full"/>
        <h1 className="text-xl font-bold">Beyond UI</h1>
        </div>
        <div className="flex items-center gap-6 ">
        <nav className="flex gap-6 ">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/about">About Us</NavLink>
            <NavLink href="/features">Features</NavLink>
            <NavLink href="/blog">Blog</NavLink>
            <NavLink href="/contact">Contact Us</NavLink>
        </nav>
        <div className="flex gap-4">
            <Button>Demo</Button>
            <Button>Get Started</Button>
         </div> 
        </div>
     </header>




    )


}

