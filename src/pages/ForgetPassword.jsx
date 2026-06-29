

function ForgetPassword() {
  return (

<section className="w-full h-[587px]">
  <div className="">
    <h1 className=" pt-[60px] px-[680px] whitespace-nowrap text-[20px] text-[#D9176C] leading-[22px] font-SemiBold">Forget Password?</h1>
    <p className="  mt-[16px] px-[600px] whitespace-nowrap text-[18px] text-[#22222280] leading-[22px] font-Regular">Enter your email to reset your password</p>
  </div>

  <div className="w-[576px] h-[54px] ml-[470px] mt-[73px] ">
  <h2
    htmlFor="input-base"
    className="block mb-[8px] text-sm font-medium text-[18px] leading-[100%] text-[#222222]"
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
</div>


<div className="w-[576px] h-[48px] ml-[470px] mt-[60px]  rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold
  hover:shadow-xl active:scale-95 transition-all duration-200 text-[#ffffff] text-[18px] items-center py-[12px] px-[220px]" style={{fontFamily: 'Fraunces'}} >
  <a href="/AddCode" >Send reset code</a>
  </div>

</section>

  );
}

export default ForgetPassword