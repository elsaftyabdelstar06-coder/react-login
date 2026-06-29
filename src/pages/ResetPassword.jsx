import { useState } from "react";

function ResetPassword() {

  const[rememberMe,setRememberMe]=useState(false);
  
  return (
    <section className="w-full h-[386px]">
      <h1 className="w-[576px]  pt-[60px] px-[650px] whitespace-nowrap text-[20px] text-[#D9176C] leading-[100%] font-SemiBold">Create new password!</h1>
 <p className="mt-[16px] px-[560px] whitespace-nowrap text-[16px] text-[#22222280]  leading-[22px] font-Regular">
 <span className="px-[100px] "> Create a strong password </span> <br></br> Your new password must be different from previous one
        </p>


        <div className="w-[576px]  ml-[470px] mt-[73px] ">
  <h2
    
    className=" mb-[1px] text-sm font-medium text-[18px] leading-[100%] mt-[57px] text-[#222222]"
  >
    Password
  </h2>
<div className="relative w-full flex mt-[8px]  ">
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
      text-[#22222290]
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
  <p className="mt-[8px]  text-[16px] text-[#22222280]  leading-[22px] font-Regular">Must be at least 8 characterss</p>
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
      text-[#22222290]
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

<label className="flex items-center gap-2 text-[16px] text-[#22222290]">

      <input

        type="checkbox"

        checked={rememberMe}

        onChange={(e) => setRememberMe(e.target.checked)}

      />

Remember me

    </label>


</div>


<div className="w-[576px] h-[48px] ml-[470px] mt-[40px]  rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold
  hover:shadow-xl active:scale-95 transition-all duration-200" >
  <h2 className="text-[#ffffff] text-[18px] items-center py-[12px] px-[220px]" style={{fontFamily: 'Fraunces'}}>Reset password</h2>
</div>

    </section>

  );
}

export default ResetPassword
