import amazon4 from "../assets/images/amazon4.svg";
import verizon from "../assets/images/verizon.svg";
import microsoft from "../assets/images/microsoft.svg";
import netflix from "../assets/images/netflix.svg";
import sony from "../assets/images/sony.svg";
import benefit from "../assets/images/benefit.webp";
import { FaGithub } from "react-icons/fa";
import { SlEmotsmile } from "react-icons/sl";
import { IoBarChart } from "react-icons/io5";
import { BsArrowUpLeftSquare } from "react-icons/bs";
import benefit2 from "../assets/images/benefit2.webp";
import { ImMobile } from "react-icons/im";
import { MdLightMode } from "react-icons/md";
import { VscSettings } from "react-icons/vsc";
import TestimonialContent from "./TestimonialContent";
import Faq from "./Faq";

export default function Home() {
  return (
    <section className="bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto py-20 px-8">
        {/* main container with 2  div */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          {/* left side ka 1 div */}
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight ">
              Free Landing Page <br />
              Template for startups
            </h1>

            <p className="mt-6 text-xl font-medium text-gray-300  ">
              Nextly is a free landing page & marketing website template for
              startups and indie projects. Its built with Next.js & TailwindCSS.
              And its completely open-source.
            </p>

            <div className="mt-8 flex items-center gap-5 ">
              <button className="bg-indigo-600 px-6 py-3 rounded-md text-lg font-semibold hover:bg-indigo-700 transition">
                Download for Free
              </button>
              <button className="flex items-center gap-2 text-gray-400 text-md font-semibold hover:text-white transition">
                <span className="text-xl">
                  <FaGithub />
                </span>
                View on Github
              </button>
            </div>
          </div>
          {/* right side 2 div */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src="hero-image.webp"
              alt="image"
              className="max-w-full h-auto"
            />
          </div>
        </div>
        {/* 2 main  Div jisme 1 div hai */}
        <div className="mt-20 text-center ">
          <h2 className="text-xl font-medium tracking-wider    text-gray-300">
            Trusted by{" "}
            <span className="text-blue-500 font-semibold">2000+</span> customers
            worldwide
          </h2>
          {/* images flex */}
          <div className="flex flex-wrap  gap-5 md:gap-10 justify-center items-center mt-5 ">
            <img
              src={amazon4}
              alt="amazon image"
              className="w-50 h-auto bg-white opacity-60 hover:opacity-70 grayscale-100 contrast-100 brightness-200 "
            />

            <img
              src={verizon}
              alt="verizon image"
              className="grayscale-100 w-50 opacity-60 hover:opacity-70  invert contrast-100 brightness-200 h-auto"
            />

            <img
              src={microsoft}
              alt="microsoft image"
              className="w-50 grayscale-100 h-auto opacity-60 hover:opacity-70 contrast-100 brightness-200"
            />

            <img
              src={netflix}
              alt="netflix image"
              className="w-50  h-auto grayscale-100 opacity-90 brightness-210 contrast-50 hover:opacity-120 "
            />

            <img
              src={sony}
              alt="sony image"
              className="w-50 h-auto grayscale opacity-60 brightness-200 contrast-100 hover:opacity-70"
            />
          </div>
        </div>

        {/* 3 main div */}
        {/* NEXTLY BENEFITS Section */}

        <div className=" mt-10 p-8 max-w-5xl text-center flex flex-col justify-center items-center mx-auto  ">
          {/* Small Label */}
          <p className="text-indigo-500 font-semibold tracking-widest text-sm ">
            NEXTLY BENEFITS
          </p>

          {/* Heading */}
          <h2 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">
            Why should you use this landing page
          </h2>

          {/* Description */}
          <p className="mt-6  text-gray-400  text-wrap text-lg font-medium leading-relaxed ">
            Nextly is a free landing page & marketing website template for
            startups and indie projects. Its built with Next.js & TailwindCSS.
            And its completely open-source.
          </p>
        </div>

        {/* Highlight your Benefits */}

        <div className="max-w-7xl mx-auto mt-20 px-6 flex flex-col md:flex-row items-center gap-16">
          {/* Left side */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src={benefit}
              alt="benefit image"
              className="max-w-full h-auto"
            />
          </div>
          {/* Right side */}
          <div className="md:w-1/2">
            <h3 className="text-4xl  font-bold "> Highlight your benefits</h3>
            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              You can use this space to highlight your first benefit or a
              feature of your product. It can also contain an image or
              Illustration like in the example along with some bullet points.
            </p>

            {/* main div Points */}
            <div className="mt-10 space-y-8">
              {/* 1 div */}
              <div className="flex items-center gap-5">
                <div className="bg-indigo-500 p-4  rounded-xl text-xl">
                  <SlEmotsmile />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">
                    {" "}
                    Understand your customers
                  </h4>
                  <p className="text-gray-400 mt-2">
                    Then explain the first point briefly in one or two lines.
                  </p>
                </div>
              </div>
              {/* 2 div point */}
              <div className="flex items-center gap-5">
                <div className="bg-indigo-500 p-4  rounded-xl text-xl">
                  <IoBarChart />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">
                    Improve acquisition{" "}
                  </h4>
                  <p className="text-gray-400 mt-2">
                    {" "}
                    Here you can add the next benefit point.
                  </p>
                </div>
              </div>
              {/* 3rd point  */}

              <div className="flex items-center gap-5">
                <div className="bg-indigo-500 p-4  rounded-xl text-xl">
                  <BsArrowUpLeftSquare />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">
                    {" "}
                    Drive customer retention
                  </h4>
                  <p className="text-gray-400 mt-2">
                    This will be your last bullet point in this section.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Second Benefit Section */}

        <div className="max-w-7xl mt-32 px-6 mx-auto flex flex-col md:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="md:w-1/2">
            <h3 className="text-4xl font-bold">Offer more benefits here</h3>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              You can use this same layout with a flip image to highlight your
              rest of the benefits of your product. It can also contain an image
              or Illustration as above section along with some bullet points.
            </p>

            {/* Bullet Points */}
            <div className="mt-10 space-y-8">
              {/* Item 1 */}
              <div className="flex items-center gap-5">
                <div className="bg-indigo-600 text-xl p-4 rounded-xl">
                  <ImMobile />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">
                    Mobile Responsive Template
                  </h4>
                  <p className="text-gray-400 mt-2">
                    Nextly is designed as a mobile first responsive template.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center gap-5">
                <div className="bg-indigo-600 text-xl p-4 rounded-xl">
                  <VscSettings />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">
                    Powered by Next.js & TailwindCSS
                  </h4>
                  <p className="text-gray-400 mt-2">
                    This template is powered by latest technologies and tools.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex  items-center gap-5">
                <div className="bg-indigo-600 p-4 text-xl rounded-xl">
                  <MdLightMode />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">Dark & Light Mode</h4>
                  <p className="text-gray-400 mt-2">
                    Nextly comes with a zero-config light & dark mode.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src={benefit2}
              alt="Benefit Illustration"
              className="max-w-full h-auto"
            />
          </div>
        </div>
        {/* Watch a video */}
        <div className="mt-30 items-center text-center flex flex-col  space-y-5 ">
          <p
            className=" font-bold tracking-wider
            text-indigo-500 uppercase"
          >
            Watch a video
          </p>
          <h3 className="text-3xl font-bold max-w-2xl tracking-tight lg:text-4xl text-gray-250  ">
            Learn how to fullfil your needs
          </h3>
          <p className="text-gray-400 text-lg lg:text-xl max-w-2xl font-semibold leading-normal ">
            This section is to highlight a promo or demo video of your product.
            Analysts says a landing page with video has 3% more conversion rate.
            So, don't forget to add one. Just like this.
          </p>
        </div>

        {/* Video Section */}

        <div className="max-w-6xl mt-32 px-6 mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 h-[400px] md:h-[500px] flex items-center justify-center">
            <a
              href="https://youtu.be/3LRZRSIh_KE?si=8Bmb0mpAuyyzYmVxc"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition duration-300"
            >
              <div
                className="w-0 h-0 
          border-t-[10px] border-t-transparent
          border-b-[10px] border-b-transparent
          border-l-[16px] border-l-indigo-600
          ml-1"
              ></div>
            </a>
          </div>
        </div>

        <div className=" max-w-4xl mx-auto  mt-15 p-4 text-center flex flex-col items-center gap-5">
          <p className="text-indigo-500 tracking-wider uppercase font-semibold">
            Testimonials
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-250 ">
            Here's what our customers said
          </h1>
          <p className="text-gray-400 text-lg font-medium md:text-xl leading-relaxed">
            Testimonials is a great way to increase the brand trust and
            awareness.
            <br /> Use this section to highlight your popular customers.
          </p>
        </div>
        <TestimonialContent />

        {/* Faq */}

        <div className="max-w-4xl mt-10 mx-auto flex flex-col items-center text-center justify-center p-6 space-y-4 ">
          <p className="text-indigo-600 tracking-wider font-bold uppercase">
            FAQ
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-250    leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-400  font-semibold max-w-xl text-center text-lg leading-relaxed mb-10">
            Answer your customers possible questions here, it will increase the
            conversion rate as well as support or chat requests.
          </p>
        </div>
        {/* accordion  */}

        <Faq />

        {/* second last dev */}
        <div className="max-w-4xl mx-auto flex flex-wrap w-full  items-center justify-between text-white px-8 gap-5 mt-20 bg-indigo-500 py-8 lg:px-12 lg:py-12 lg:flex-nowrap rounded-xl ">
          <div className="flex flex-col gap-3 ">
            <h4 className="text-2xl lg:text-3xl  font-medium  ">
              Ready to try-out this template?
            </h4>
            <p className="text-gray-200 text-xl  leading-tight font-semibold">
              Don't let your visitors see a poor landing.
            </p>
          </div>

          <button className="bg-white text-indigo-600 px-6 py-4 text-lg font-semibold rounded-md cursor-pointer text-center tracking-wide">
            Download for Free
          </button>
        </div>
      </div>
    </section>
  );
}
