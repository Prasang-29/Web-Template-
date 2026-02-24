import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-zinc-400 border-t border-zinc-800 ">

      <div className="max-w-6xl mx-auto px-8 pt-16 pb-8">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* Left Section */}
          <div className="max-w-sm">

            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <img src="Nextly logo.png" alt="Logo" className="w-12 h-12" />
              <h2 className="text-white text-3xl font-semibold">Nextly</h2>
            </div>

            {/* Description */}
            <p className="leading-relaxed  font-semibold text-gray-300">
              Nextly is a free landing page & marketing website template
              for startups and indie projects. Its built with Next.js &
              TailwindCSS. And its completely open-source.
            </p>

            {/* Vercel Badge */}
            <button className="mt-5  "> 
              <img src="V1-badge gemine.PNG"  alt="Vercel badge" className="w-50 rounded-md bg-black  cursor-pointer h-auto" />
            </button>

          </div>

          {/* Middle Section */}
          <div className="flex  gap-20 ">

            <div>
              <h3 className="text-gray-300 mb-5 text-xl hover:text-white font-bold  px-4">Product</h3>
              <ul className="space-y-3 font-semibold tracking-wide px-4 text-center  ">
                <li className="hover:text-white cursor-pointer transition ">Features</li>
                <li className="hover:text-white cursor-pointer transition">Pricing</li>
                <li className="hover:text-white cursor-pointer transition">Company</li>
                <li className="hover:text-white cursor-pointer transition">Blog</li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-300 mb-5 text-xl hover:text-white font-bold px-4 ">Terms</h3>
              <ul className="space-y-3 font-semibold px-4 text-center tracking-wide">
                <li className="hover:text-white cursor-pointer transition">Privacy</li>
                <li className="hover:text-white cursor-pointer transition">Legal</li>
              </ul>
            </div>

          </div>

          {/* Right Section */}
          <div>
            <h3 className="text-gray-300 mb-5 text-xl hover:text-white text-center px-4 font-bold">Follow us</h3>
            <div className="flex gap-5 px-4 py-2 text-xl">
              <FaTwitter className="hover:text-white cursor-pointer transition" />
              <FaFacebook className="hover:text-white cursor-pointer transition" />
              <FaInstagram className="hover:text-white cursor-pointer transition" />
              <FaLinkedin className="hover:text-white cursor-pointer transition" />
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="text-center mt-8  text-zinc-200">
          Copyright © 2024. Made with ♥ by Web3Templates Illustrations from Glazestock.
        </div>

      </div>
    </footer>
  )
}





