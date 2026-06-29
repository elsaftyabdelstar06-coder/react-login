import { useState } from "react";


function Signup() {
const[rememberMe,setRememberMe]=useState(false);


  return (
  <section className='w-full ' >
    <div className='flex flex-nowrap gap-[10px] ml-[470px] mt-[60px]'>
      <div className=" w-[280px] h-[57px] ">
  
      <h2
    htmlFor="input-base"
    className="block mb-[8px] text-sm font-medium text-[18px] leading-[100%] text-[#222222]"
  >
First Name 
  </h2>

  <input
    id="input-base"
    type="text"
    placeholder="First Name "
    className="
      w-full
      px-4
      py-2.5
      sm:py-3
      rounded-lg
      bg-white
      text-[#22222280]
      border
      border-gray-300
      outline-none
      focus:border-[#000000]
      focus:outline-none
      focus:ring-0
      transition-colors
      duration-50
    "
  />
</div>

   <div className=" w-[280px] h-[54px]">

      <h2
    htmlFor="input-base"
    className="block mb-[8px] text-sm font-medium text-[18px] leading-[100%] text-[#222222]"
  >
Last Name
  </h2>

  <input
    id="input-base"
    type="text"
    placeholder="Last Name"
    className="
      w-full
      px-4
      py-2.5
      sm:py-3
      rounded-lg
      bg-white
            text-[#22222280]

      border
      border-gray-300
      outline-none
      focus:border-[#000000]
      focus:outline-none
      focus:ring-0
      transition-colors
      duration-50
    "
  />
</div>



    </div>


<div className="w-[576px] h-[54px] ml-[470px] mt-[40px] ">
  <h2
    htmlFor="input-base"
    className="block mb-[8px] text-sm font-medium text-[18px] leading-[100%]  text-[#222222]"
  >
    Email
  </h2>

  <input
    id="input-base"
    type="text"
    placeholder="example@gmail.com"
    className="
      w-full
      px-4
      py-2.5
      sm:py-3
      rounded-lg
      bg-white
            text-[#22222280]

      border
      border-gray-300
      outline-none
      focus:border-[#000000]
      focus:outline-none
      focus:ring-0
      transition-colors
      duration-50
    "
  />
</div>


<div className="w-[576px]  ml-[470px]  ">
  <h2
    
    className=" mb-[8px] text-sm font-medium text-[18px] leading-[100%] mt-[50px] text-[#222222]"
  >
    Password
  </h2>
<div className="relative w-full flex  ">
  <input
    id="input-base"
    type="text"
    placeholder="Enter password"
    
    className="
      w-full
      px-4
      py-2.5
      sm:py-3
      rounded-lg
      bg-white
            text-[#22222280]

      border
      border-gray-300
      outline-none
      focus:border-[#000000]
      focus:outline-none
      focus:ring-0
      transition-colors
      duration-50
    "
  />
   <img src="/public/Vector (6).svg" alt="" className="absolute  right-4 top-4 " />

  </div>
</div>
    

    <div className="w-[576px]  ml-[470px]  ">
  <h2
    
    className=" mb-[8px] text-sm font-medium text-[18px] leading-[100%] mt-[24px] text-[#222222]"
  >
   Confirm password
  </h2>
<div className="relative w-full flex ">
  <input
    id="input-base"
    type="text"
    placeholder="Enter password"
    
    className="
      w-full
      px-4
      py-2.5
      sm:py-3
      rounded-lg
      bg-white
            text-[#22222280]

      border
      border-gray-300
      outline-none
      focus:border-[#000000]
      focus:outline-none
      focus:ring-0
      transition-colors
      duration-50
    "
  />
   <img src="/public/Vector (6).svg" alt="" className="absolute  right-4 top-4 " />

  </div>

</div>


<div className="flex flex-nowrap ml-[470px] gap-[5px] mt-[16px] leading-[100%] font-Regular" style={{fontFamily: 'Fraunces'}}>

<label className="flex items-center gap-2 text-[16px] text-[#222222]">

      <input

        type="checkbox"

        checked={rememberMe}

        onChange={(e) => setRememberMe(e.target.checked)}

      />

   Agree with

    </label>

<div className="mr-[470px] text-[16px] text-[#D9175c] ">
  <h4>Terms & Conditions</h4>
</div>

</div>


<div className="w-[576px] h-[48px] ml-[470px] mt-[40px]  rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold
  hover:shadow-xl active:scale-95 transition-all duration-200" >
  <h2 className="text-[#ffffff] text-[18px] items-center py-[12px] px-[240px]" style={{fontFamily: 'Fraunces'}}>Sign Up</h2>
</div>

<div className="flex flex-nowrap ml-[650px] gap-[4px] mt-[40px]">
  <h4 className="text-[18px] font-Regular leading-[100%] text-[#222222]">Already have an account?</h4>
<a href="/Login" className="text-[#D9176C] text-[18px] font-SemiBold leading-[100%] " style={{fontFamily: 'Fraunces'}}>Login</a>
</div>


<div className="flex items-center my-8">

  <div className="flex-1 h-[2px] bg-gray-300"></div>
  <span className="px-4 text-[18px] font-sans text-[#222222]">or</span>
  <div className="flex-1 h-[2px] bg-gray-300"></div>
</div>


<div className="flex w-[576px] h-[48px] ml-[470px] mt-[50px] gap-[10px] rounded-lg bg-[#ffffff] font-Regular
  hover:shadow-xl hover:scale-95 transition-all duration-700">
    <img src="/public/logos_google-icon.svg" alt="" className="w-[30px]  ml-[200px] py-[13px]  items-center  "/>
  <h2 className="  text-[18px] items-center pt-[12px] text-[#222222] "style={{fontFamily: 'Fraunces'}} >Sign Up with Google</h2>
</div>

<div className="flex w-[576px] h-[48px] ml-[470px] mt-[12px] gap-[10px] rounded-lg bg-[#ffffff] font-Regular
  hover:shadow-xl hover:scale-95 transition-all duration-700">
    <img src="/public/Group.svg" alt="" className="w-[30px]  ml-[200px] py-[13px]  items-center  "/>
  <h2 className="  text-[18px] items-center pt-[12px] text-[#222222] "style={{fontFamily: 'Fraunces'}} >Sign Up with Facebook</h2>
</div>

  </section>
  )
}

export default Signup
