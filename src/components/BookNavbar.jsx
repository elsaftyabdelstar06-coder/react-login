
function BookNavbar() {
  return (

    <section className="relative">
      <img src="/public/533643aa8db82414f48d43a992d009dda3961386.png" alt="" 
      className="w-full h-[120px] object-cover scale-x-[-1] brightness-35"
      />
    <nav className="absolute w-full h-[88px] pl-[140px] top-0 left-0  border-none bg-[#ffffff32] backdrop-blur-[2px] z-999">
  <div className="flex items-center h-[50px] justify-between text-[#ffffff]" style={{fontRoot: 'Roboto'}}>

    {/* Logo */}
    <div className="flex items-center gap-[8px] pt-[28px]">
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
  

  <div className="flex items-center gap-8 mt-[24px] pr-[150px]">

   <div className="relative">
<img src="/public/heart (1) 1 (1).svg" alt="" className="w-[24px] h-[24px] "  />
    <span className="absolute -top-2 -right-2 w-[18px] h-[18px] rounded-full bg-[#C43D68]
      text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
      12
    </span>
  </div>


  <div className="relative">
<img src="/public/shopping-cart (1) 1.svg" alt="" className="w-[24px] h-[24px]" />
    <span className="absolute -top-2 -right-2 w-[18px] h-[18px] rounded-full bg-[#C43D68]
      text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
      10
    </span>
  </div>

<div className="avatar avatar-online">
  <div className="w-[40px] h-[40px] rounded-full">
    <img src="/public/7098886df02b2521176bde95e31347ff1428d87f.jpg" />
  </div>
</div>

<div className="">
    <h1 className="font-semibold text-[16px] leading-[22px] ">John Smith</h1>
    <p className="font-Light text-[14px] leading-[22px] text-[#FFFFFF80]">Johnsmith@gmail.com</p>
</div>
<div className="">
    <img src="/public/arrow-left.svg" alt="" />
</div>

</div>

  </div>
</nav>
</section>


  );
}

export default BookNavbar