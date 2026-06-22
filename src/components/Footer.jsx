import React from "react";

function Footer() {
  return (
    <footer className="w-full h-[370px] mt-[500px] px-[60px] bg-gradient-to-r from-[#2b1463] to-[#13072d] text-white">

   
      <div className="flex items-center justify-between w-full pt-[120px]">
        <div className="flex items-center gap-[60px]">

          <div className="flex items-center gap-2">
            <img src="/Vector (3).svg" alt="book" />
            <span className="text-[16px] font-semibold">
              Bookshop
            </span>
          </div>

   
          <ul className="flex  gap-[24px] text-[#ffffff] text-[18px] leading-[100%] font-semibold  ">
      <li className="hover:text-purple-500  transition relative pb-1 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#A78BFA] after:transition-all after:duration-300 hover:after:w-full"><a href="Home">Home</a></li>
      <li className="hover:text-purple-500  transition relative pb-1 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#A78BFA] after:transition-all after:duration-300 hover:after:w-full"><a href="#">Books</a></li>
      <li className="hover:text-purple-500 transition relative pb-1 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#A78BFA] after:transition-all after:duration-300 hover:after:w-full"><a href="#">About us</a></li>
    </ul>

        </div>


        <div className="flex items-center gap-4">
          <img src="/Social Icons.svg" alt="facebook" className="cursor-pointer transition-all duration-300 hover:scale-150 hover:rotate-360 transition 
hover:shadow-[0_0_20px_rgba(59,130,246,0.9)]
" />
          <img src="/Social Icons (1).svg" alt="instagram" className="cursor-pointer transition-all duration-300 hover:scale-150 hover:rotate-360 hover:shadow-[0_0_20px_rgba(59,130,246,0.9)]"/>
          <img src="/Social Icons (2).svg" alt="youtube" className="cursor-pointer transition-all duration-300 hover:scale-150 hover:rotate-360 hover:shadow-[0_0_20px_rgba(59,130,246,0.9)]"/>
          <img src="/Social Icons (3).svg" alt="x" className="cursor-pointer transition-all duration-300 hover:scale-150 hover:rotate-360 hover:shadow-[0_0_20px_rgba(59,130,246,0.9)]"/>
        </div>

      </div>

  
      <div className="border-t border-white/20 my-5"></div>


      <div className="flex items-center justify-between">

        <p className="text-[16px] font-Regular leading-[150%] text-[#ffffff]">
          &lt;Developed By&gt; EraaSoft &lt;All Copy Rights Reserved @2024
        </p>

        <div className="flex items-center gap-3">

          <img src="/public/Vector (4).svg" alt="language" />

          <button className="w-[128px] items-center text-[#ffffff55] flex items-center gap-[39px] border border-[#ffffff88] rounded-[8px] pl-[16px] pr-[8px] py-[4px] text-sm transition duration-300
hover:shadow-[0_0_20px_rgba(59,130,246,0.9)]
hover:scale-105">
            English

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 "
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>

          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
