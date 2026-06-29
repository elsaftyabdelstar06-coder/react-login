import { useRef } from "react";

function VerifyPassword() {
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value;

   
    if (!/^\d?$/.test(value)) {
      e.target.value = "";
      return;
    }
    if (value && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {

    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <section className="w-[full] h-[552px]">
      <div>
        <h1 className="pt-[60px] px-[650px] whitespace-nowrap text-[20px] text-[#D9176C] leading-[22px] font-SemiBold">
          Reset your password!
        </h1>

        <p className="mt-[16px] px-[530px] whitespace-nowrap text-[18px] text-[#22222280] leading-[22px] font-Regular">
          Enter the 4 digits code that you received on your email
        </p>
      </div>

      <div className="flex justify-center gap-[30px] mt-[60px] px-[564px] text-[#222222]">
        {[0, 1, 2, 3].map((index) => (
          <input
            key={index}
            type="text"
            maxLength={1}
            inputMode="numeric"
            pattern="[0-9]"
            ref={(el) => (inputs.current[index] = el)}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="block w-[60px] h-[60px] text-center bg-white border border-gray-200 rounded-[12px] text-[30px] placeholder:text-gray-500 focus:border-gray-900 focus:ring-gray-900"
          />
        ))}
      </div>

      <div
        className="w-[330px] h-[48px] ml-[590px] mt-[40px]
        rounded-[8px] bg-gradient-to-r from-pink-500 to-purple-600
        text-white text-[18px] font-semibold
        flex items-center justify-center
        hover:shadow-xl active:scale-95
        transition-all duration-200"
        style={{ fontFamily: "Fraunces" }}
      >
        <a href="/ResetPassword">Reset password</a>
      </div>

      <div className="flex flex-nowrap ml-[630px] gap-[4px] mt-[40px]">
        <h4 className="text-[18px] font-Regular leading-[100%] text-[#222222]">
          Didn’t receive a code?
        </h4>

        <a
          href="/AddCode"
          className="text-[#D9175C] text-[18px] font-SemiBold leading-[100%]"
          style={{ fontFamily: "Fraunces" }}
        >
          Send again
        </a>
      </div>
    </section>
  );
}

export default VerifyPassword;
