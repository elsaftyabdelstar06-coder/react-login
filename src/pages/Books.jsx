import React from 'react'
import { useNavigate } from 'react-router-dom'

function Books() {
const navigate = useNavigate();

  return (


  <section className='w-full h-[1300px] flex'>
<div>
    <div className='pt-[60px] pl-[60px] flex gap-[16px]' style={{fontFamily: 'Fraunces'}}>
        <img src="/public/settings-sliders (1) 1.svg" alt="" />
        <h1 className='text-[#000000] text-[24px] font-SemiBold'>Filter</h1>
    </div>

    <div className='w-[296px] h-[430px] bg-[#ffffff] ml-[60px] mt-[32px] rounded-[8px]'>

<div className='px-[16px] pt-[16px]'>
    <div className="flex gap-[147px] text-[#D9176C80] " style={{fontBol: 'Open Sans'}}>
    <h1 className='text-[18px] font-SemiBold'>Categories</h1>
    <img src="/public/Arrow - Left 2.svg" alt="" className='w-[24px] h-[24px] rotate-270' />
    </div>


<div className='flex gap-[100px] mt-[16px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>All Categories</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(1450)</h3>
</div>


<div className='flex gap-[140px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>Business</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(140)</h3>
</div>


<div className='flex gap-[168px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>Kids</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(309)</h3>
</div>



<div className='flex gap-[175px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>Art</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(102)</h3>
</div>



<div className='flex gap-[148px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>History</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(204)</h3>
</div>




<div className='flex gap-[140px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>Romance</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(89)</h3>
</div>




<div className='flex gap-[150px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>Fantasy</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(47)</h3>
</div>




<div className='flex gap-[138px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>Self Help</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(163)</h3>
</div>


<div className='flex gap-[140px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>Cooking</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(211)</h3>
</div>


<div className='flex gap-[150px] mt-[10px]'>
<div className='flex gap-[10px]'>
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
<h1 className='text-[#000000] text-[14px] font-medium'>Sports</h1>
</div>
<h3 className='text-[#22222280] text-[14px] font-medium'>(92)</h3>
</div>


<h1 className='text-[#D9176C] text-[20px] font-semibold center ml-25' style={{fontFamily: 'Fraunces'}}>Load More</h1>

</div>


<div className='w-[296px] h-[57px]  bg-[#ffffff] mt-[24px]  rounded-[8px]'>
    <div className='flex center items-center py-[16px] px-[16px] gap-[165px] '>
<h1 className='font-[20px] font-semibold   text-[#000000]' style={{fontFamily: 'Fraunces'}}>Publisher</h1>

<img src="/public/Arrow - Left 2 black.svg" alt="" className='w-[20px] h-[20px]'/>

    </div>
</div>


<div className='w-[296px] h-[57px]  bg-[#ffffff] mt-[24px] rounded-[8px]'>
    <div className='flex center items-center py-[16px] px-[16px] gap-[200px]'>
<h1 className='font-[20px] font-semibold   text-[#000000]' style={{fontFamily: 'Fraunces'}}>Year</h1>

<img src="/public/Arrow - Left 2 black.svg" alt="" className='w-[20px] h-[20px]'/>

    </div>
</div>



    </div>
</div>


<div className="border-1 border-gray-300 h-[1800px] ml-10"></div>


<div className="flex flex-col gap-[20px]">

  <div className="flex gap-[26px] items-center">

    <div className="flex items-center w-[758px] h-[59px] mt-[60px] ml-[24px] bg-white rounded-full overflow-hidden shadow-2xl">
      <input
        type="text"
        placeholder="Search"
        className="flex-1 h-full px-8 text-[20px] font-Regular leading-[100%] text-gray-500 outline-none"
      />

      <button className="px-6 text-gray-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 24 24">
          <path d="M0 0h24v24H0z" fill="none" />
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
            <path d="M9 5a3 3 0 0 1 3-3a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3a3 3 0 0 1-3-3z" />
            <path d="M5 10a7 7 0 0 0 14 0M8 21h8m-4-4v4" />
          </g>
        </svg>
      </button>

      <div className="h-[59px] w-[2px] bg-[#58555577]"></div>

      <button className="w-[90px] h-full bg-white flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="#D9176C"
          className="w-7 h-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z"
          />
        </svg>
      </button>
    </div>

    <div className="w-[190px] h-[45px] mt-[65px] py-[10px] px-[16px] bg-white border border-[#0000001A] rounded-[12px] flex items-center justify-between">
      <h3 className="text-[#22222280] text-[18px] font-normal">Sort by</h3>
      <img src="/public/Arrow - Left 2 black.svg" alt="" className="w-[15px] h-[15px]" />
    </div>

  </div>


  <div className="flex gap-3 ml-[24px] mt-[24px]">
    <div className="px-6 h-[45px] bg-[#D9176C80] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-white">Business</h2>
    </div>

    <div className="px-6 h-[45px] border border-[#00000033] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-black">Self Help</h2>
    </div>

    
    <div className="px-6 h-[45px] border border-[#00000033] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-black">History</h2>
    </div>

    <div className="px-6 h-[45px] border border-[#00000033] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-black">Romance</h2>
    </div>

    <div className="px-6 h-[45px] border border-[#00000033] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-black">Fantasy</h2>
    </div>

   <div className="px-6 h-[45px] border border-[#00000033] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-black">Art</h2>
    </div>

       <div className="px-6 h-[45px] border border-[#00000033] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-black">Kids</h2>
    </div>

       <div className="px-6 h-[45px] border border-[#00000033] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-black">Music</h2>
    </div>

      <div className="px-6 h-[45px] border-1 border-t-[#00000033] border-b-[#00000033]  border-l-[#00000033] rounded-[12px] flex items-center justify-center hover:bg-[#D9176C] hover:text-white transition-all duration-300 cursor-pointer">
      <h2 className="text-black">Cooking</h2>
    </div>
  </div>


<div className='flex gap-[40px] mt-[40px]'>
  <div className=' pl-[24px]'>
    <img src="/public/img1.png" alt=""  className='w-[173px] h-[253px] rounded-[8px]'/>
  </div>


  <div className='flex '>
    <div className=''>
      <h1 className='text-[#222222] text-[18px] font-bold leading-[30px]'>Rich Dad And Poor Dad</h1>
      <p className= 'mt-[8px] text-[#22222280] text-[16px] font-normal leading-[22px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Mauris et ultricies est. Aliquam in justo varius, sagittis
      <br /> neque ut, malesuada leo. Aliquam in justo varius, sagittis <br /> neque ut, malesuada leo.</p>
    </div>
   <div className="w-[198px] px-[12px] py-[8px] h-[35px] border-2 border-[#EBC305]  rounded-[8px] ml-[80px] flex items-center justify-center hover:bg-[#eb0ac1] hover:text-[#EBC305] transition-all duration-300 cursor-pointer">
      <h2 className="text-[#EBC305] text-[14px] font-Regular">25% Discount code: Ne212</h2>
    </div>
  </div>




</div>




<div className=''>
<div className='flex gap-[8px] ml-[235px] -mt-[130px]'>
 <div className="rating rating-sm">
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
</div>
<h3 className='text-[#00000080] font-SemiBold text-[14px]'>(210 Review)</h3>


    <p className="text-[#00000080] text-[18px] mt-[25px] -ml-[190px] text-[16px] font-semibold ">
      Rate: <span className="text-black">4.2</span>
    </p>

<div className='flex gap-[150px]'>
    <p className="text-[#00000080] text-[14px] mt-[60px] -ml-[75px] ">
      Author: <br /> <span className="text-black font-bold text-[14px]">Robert T. Kiyosaki</span>
    </p>

       <p className="text-[#00000080] text-[14px] mt-[60px] -ml-[75px] ">
      Year: <br /> <span className="text-black font-bold text-[14px]">1997</span>
    </p>

</div>

<h1 className='text-[#000000] font-bold text-[25px] ml-[400px] '>$40.00</h1>





</div>

          <div className="flex items-center gap-[12px] -mt-[50px] ml-[690px]">
            <button onClick={() => navigate("/product/1")}
            
            className="w-[200px] h-[48px] rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white flex items-center justify-center gap-2  hover:shadow-xl active:scale-95 transition-all duration-200">
            Add To Cart

              <img
                src="/shopping-cart (1) 1.svg"
                alt=""
                className="w-[20px] h-[20px]"
              />
            </button>

            <div className="w-[48px] h-[48px] border border-pink-300 rounded-[8px] flex items-center justify-center cursor-pointer ">
              <img
                src="/heart (1) 1.svg"
                alt=""
                className="w-[20px] h-[20px]"
              />
            </div>

          </div>





</div>




<div className='flex gap-[60px] mt-[40px]'>
  <div className=' pl-[24px]'>
    <img src="/public/img1.png" alt=""  className='w-[173px] h-[253px] rounded-[8px]'/>
  </div>


  <div className='flex '>
    <div className=''>
      <h1 className='text-[#222222] text-[18px] font-bold leading-[30px]'>Rich Dad And Poor Dad</h1>
      <p className= 'mt-[8px] text-[#22222280] text-[16px] font-normal leading-[22px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Mauris et ultricies est. Aliquam in justo varius, sagittis
      <br /> neque ut, malesuada leo. Aliquam in justo varius, sagittis <br /> neque ut, malesuada leo.</p>
    </div>
   <div className="w-[198px] px-[12px] py-[8px] h-[35px] border-2 border-[#EBC305]  rounded-[8px] ml-[80px] flex items-center justify-center hover:bg-[#eb0ac1] hover:text-[#EBC305] transition-all duration-300 cursor-pointer">
      <h2 className="text-[#EBC305] text-[14px] font-Regular">25% Discount code: Ne212</h2>
    </div>
  </div>




</div>




<div className=''>
<div className='flex gap-[8px] ml-[250px] -mt-[130px]'>
 <div className="rating rating-sm">
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
</div>
<h3 className='text-[#00000080] font-SemiBold text-[14px]'>(210 Review)</h3>


    <p className="text-[#00000080] text-[18px] mt-[25px] -ml-[190px] text-[16px] font-semibold ">
      Rate: <span className="text-black">4.2</span>
    </p>

<div className='flex gap-[150px]'>
    <p className="text-[#00000080] text-[14px] mt-[60px] -ml-[75px] ">
      Author: <br /> <span className="text-black font-bold text-[14px]">Robert T. Kiyosaki</span>
    </p>

       <p className="text-[#00000080] text-[14px] mt-[60px] -ml-[75px] ">
      Year: <br /> <span className="text-black font-bold text-[14px]">1997</span>
    </p>

</div>

<h1 className='text-[#000000] font-bold text-[25px] ml-[390px] '>$40.00</h1>





</div>

          <div className="flex items-center gap-[12px] -mt-[50px] ml-[700px]">
            <button  onClick={() => navigate("/product/2")}

            className="w-[200px] h-[48px] rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white flex items-center justify-center gap-2  hover:shadow-xl active:scale-95 transition-all duration-200">
              Add To Cart

              <img
                src="/shopping-cart (1) 1.svg"
                alt=""
                className="w-[20px] h-[20px]"
              />
            </button>

            <div className="w-[48px] h-[48px] border border-pink-300 rounded-[8px] flex items-center justify-center cursor-pointer ">
              <img
                src="/heart (1) 1.svg"
                alt=""
                className="w-[20px] h-[20px]"
              />
            </div>

          </div>





</div>




<div className='flex gap-[60px] mt-[40px]'>
  <div className=' pl-[24px]'>
    <img src="/public/img1.png" alt=""  className='w-[173px] h-[253px] rounded-[8px]'/>
  </div>


  <div className='flex '>
    <div className=''>
      <h1 className='text-[#222222] text-[18px] font-bold leading-[30px]'>Rich Dad And Poor Dad</h1>
      <p className= 'mt-[8px] text-[#22222280] text-[16px] font-normal leading-[22px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Mauris et ultricies est. Aliquam in justo varius, sagittis
      <br /> neque ut, malesuada leo. Aliquam in justo varius, sagittis <br /> neque ut, malesuada leo.</p>
    </div>
   <div className="w-[198px] px-[12px] py-[8px] h-[35px] border-2 border-[#EBC305]  rounded-[8px] ml-[80px] flex items-center justify-center hover:bg-[#eb0ac1] hover:text-[#EBC305] transition-all duration-300 cursor-pointer">
      <h2 className="text-[#EBC305] text-[14px] font-Regular">25% Discount code: Ne212</h2>
    </div>
  </div>




</div>




<div className=''>
<div className='flex gap-[8px] ml-[250px] -mt-[130px]'>
 <div className="rating rating-sm">
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
  <input type="radio" name="rating-6" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
</div>
<h3 className='text-[#00000080] font-SemiBold text-[14px]'>(210 Review)</h3>


    <p className="text-[#00000080] text-[18px] mt-[25px] -ml-[190px] text-[16px] font-semibold ">
      Rate: <span className="text-black">4.2</span>
    </p>

<div className='flex gap-[150px]'>
    <p className="text-[#00000080] text-[14px] mt-[60px] -ml-[75px] ">
      Author: <br /> <span className="text-black font-bold text-[14px]">Robert T. Kiyosaki</span>
    </p>

       <p className="text-[#00000080] text-[14px] mt-[60px] -ml-[75px] ">
      Year: <br /> <span className="text-black font-bold text-[14px]">1997</span>
    </p>

</div>

<h1 className='text-[#000000] font-bold text-[25px] ml-[390px] '>$40.00</h1>





</div>

          <div className="flex items-center gap-[12px] -mt-[50px] ml-[700px]">
            <button  onClick={() => navigate("/product/3")}
            
            className="w-[200px] h-[48px] rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white flex items-center justify-center gap-2  hover:shadow-xl active:scale-95 transition-all duration-200">
              Add To Cart

              <img
                src="/shopping-cart (1) 1.svg"
                alt=""
                className="w-[20px] h-[20px]"
              />
            </button>

            <div className="w-[48px] h-[48px] border border-pink-300 rounded-[8px] flex items-center justify-center cursor-pointer ">
              <img
                src="/heart (1) 1.svg"
                alt=""
                className="w-[20px] h-[20px]"
              />
            </div>

          </div>



</div>


<div className='flex gap-[30px] px-[250px] pt-[169px]'>
<div className='flex gap-4 border border-amber-600 rounded-[8px] w-[120px] items-center px-[15px] p-[5px] hover:scale-110 transition duration-300'>
  <img src="/public/Arrow - Left 2.svg" alt="" />
  <h3 className='text-[#D9176C] '>Previous</h3>
</div>


<div className="w-[40px] h-[40px]  bg-[#D9176C] text-[#000000] items-center px-[14px] py-[7px] border  rounded-[8px] text-[18px]  hover:bg-pink-700 hover:scale-110 transition duration-300">
<button>1</button>
</div>

<div className="w-[40px] h-[40px] bg-[#FFFFFF] text-[#000000] items-center px-[14px] py-[7px]  rounded-[8px] text-[18px]  hover:bg-pink-700 hover:scale-110 transition duration-300">
<button>2</button>
</div>



<div className="w-[40px] h-[40px] bg-[#FFFFFF] text-[#000000] items-center px-[14px] py-[7px]  rounded-[8px] text-[18px]  hover:bg-pink-700 hover:scale-110 transition duration-300 ">
<button>3</button>
</div>


<div className="w-[40px] h-[40px] bg-[#FFFFFF] text-[#000000] items-center px-[14px] py-[7px]  rounded-[8px] text-[18px]  hover:bg-pink-700 hover:scale-110 transition duration-300
  ">
<button>....</button>
</div>

<div className='flex gap-4 border border-amber-600 rounded-[8px] w-[120px] items-center px-[25px] p-[5px] hover:scale-110 transition duration-300 '>
  <h3 className='text-[#D9176C] '>Next..</h3>
  <img src="/public/Arrow - Left 2.svg" alt="" className='rotate-180'/>

</div>

</div>


<h1 className='
text-[#22222280]
px-[360px]
text-[20px]
mt-[10px]

'>1-20 of 5000+ Book available</h1>


</div>


  </section> 

  )
}

export default Books