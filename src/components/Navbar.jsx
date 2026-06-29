
function Navbar() {
  return (
    <section className="relative">
      <img src="/public/533643aa8db82414f48d43a992d009dda3961386.png" alt="" 
      className="w-full h-[360px] object-cover scale-x-[-1] brightness-35"
      />
    <nav className="absolute w-full  px-[140px] top-0 left-0 py-[30px] border-none bg-[#ffffff22] backdrop-blur-[2px] z-999">
  <div className="flex items-center h-[50px] justify-between text-[#ffffff]" style={{fontRoot: 'Roboto'}}>

    {/* Logo */}
    <div className="flex items-center gap-[8px]">
<img src="/public/Vector (3).svg" alt="" />
      <h1 className="text-[16px] leading-[100%] font-Regular mr-[24px]" >
        Bookshop
      </h1>
    
    <div className="h-8 w-[2px] bg-[#ffffff77]"></div>

    {/* Links */}
    <ul className="flex  gap-[40px] text-[#ffffff] text-[18px] leading-[100%] font-semibold ml-[24px]  ">
      <li className="hover:text-purple-500  transition relative pb-1 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#A78BFA] after:transition-all after:duration-300 hover:after:w-full"><a href="Home">Home</a></li>
      <li className="hover:text-purple-500  transition relative pb-1 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#A78BFA] after:transition-all after:duration-300 hover:after:w-full"><a href="Books">Books</a></li>
      <li className="hover:text-purple-500 transition relative pb-1 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#A78BFA] after:transition-all after:duration-300 hover:after:w-full"><a href="#">About us</a></li>
    </ul>
</div>
    {/* Buttons */}
    <div className="flex gap-[12px] text-[16px] leading-[100%] font-semibold ml-[24px] ">
    <a href="/Login" class="bg-[#D9176C] text-[#ffffff] border-none px-[18px] py-[12px] rounded-lg font-medium
               transition-all duration-300 ease-in-out
               hover:scale-105 hover:-translate-z-2 hover:shadow-md ">
  Log In
</a>
 <a href="/Signup"  class="bg-white text-[#D9176C] border border-raspberry-300 px-[18px] py-[12px] rounded-lg font-medium
               transition-all duration-300 ease-in-out
               hover:scale-105 hover:-translate-z-2 hover:shadow-md">
  Sign Up
</a>
    </div>

  </div>
</nav>
</section>


  );
}

export default Navbar
