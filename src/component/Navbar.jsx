import { MdDarkMode } from "react-icons/md";
export default function Navbar() {
  return (
    <nav className=" bg-linear-to-br from-blue-950 to-cyan-800  text-white" >
      <div className=" max-w-7xl mx-auto py-10 px-8 flex justify-between items-center  ">
        {/* 1 div logo */}
        <div className=" flex items-center  gap-3  ">
          
          <img src="Nextly logo.png" alt="Logo" width="40"height="" />
          <h1 className="text-2xl text-blue-500 font-bold">Nextly</h1>
          
        </div>
        {/*2 div list */}
        <div className="hidden md:flex items-center gap-8 text-gray-300 text-lg font-medium ">
           <a href="" className="hover:text-white hover:text-xl  "> Product</a>
           <a href="" className="hover:text-white hover:text-xl ">Features</a>
           <a href="" className="hover:text-white hover:text-xl ">Pricing</a>
           <a href="" className="hover:text-white hover:text-xl ">Company</a>
           <a href="" className="hover:text-white hover:text-xl">Blog</a>
        </div>
        {/* button */}
        <div className="hidden md:flex items-center gap-6">
        <button className="bg-blue-500 px-4 py-2 rounded-lg cursor-pointer hover:text-black "> Get Started</button>
        <span><MdDarkMode /></span>
        </div>
      </div>
    </nav>
  );
}
