import { MdDarkMode } from "react-icons/md";
export default function Navbar() {
  return (
    <nav className=" bg-zinc-950 text-white" >
      <div className=" max-w-7xl mx-auto py-10 px-8 flex justify-between items-center  ">
        {/* 1 div logo */}
        <div className=" flex items-center gap-3  ">
          
          <img src="Nextly logo.png" alt="Logo" width="30"height="30" />
          <h1 className="text-2xl font-semibold">Nextly</h1>
          
        </div>
        {/*2 div list */}
        <div className="hidden md:flex items-center gap-6 text-gray-300 text-lg font-medium">
           <a href="" className="hover:text-white"> Product</a>
           <a href="" className="hover:text-white">Features</a>
           <a href="" className="hover:text-white">Pricing</a>
           <a href="" className="hover:text-white">Company</a>
           <a href="" className="hover:text-white">Blog</a>
        </div>
        {/* button */}
        <div className="hidden md:flex items-center gap-6">
        <button className="bg-blue-500 px-4 py-2 rounded-lg "> Get Started</button>
        <span><MdDarkMode /></span>
        </div>
      </div>
    </nav>
  );
}
