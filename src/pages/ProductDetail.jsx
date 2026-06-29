import { useState } from "react";
import { useParams } from "react-router-dom"

function ProductDetail() {
    const { id } =useParams();

    const [count ,setCount] = useState(0);
  return (
  <section className="w-full h-[1000px]">
  <div className="flex px-[60px] py-[60px] gap-[24px]">

    {/* Image */}
    <img
      src="/public/img1.png"
      alt=""
      className="w-[312px] h-[456px]"
    />

    
    <div className="flex-1">

      
      <div className="flex justify-between items-start">
        <h1 className="text-[40px] font-bold text-black">
          Rich Dad And Poor Dad
        </h1>

        <div className="flex gap-3 mr-[100px]">
          <img src="/public/Group (1).svg" alt="" />
          <img src="/public/Group (2).svg" alt="" />
          <img src="/public/Group (3).svg" alt="" />
          <img src="/public/Group (4).svg" alt="" />
          <img
            src="/public/share (2) 1.svg"
            alt=""
            className="w-[32px] h-[32px]"
          />
        </div>
      </div>

    
      <p className="mt-[8px] text-[18px] leading-[22px] text-[#22222280] ">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Mauris et ultricies est. Aliquam in <br /> justo varius,
        sagittis neque ut,malesuada leo. Aliquam in justo
        varius, sagittis neque ut,<br /> malesuada leo.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Mauris et ultricies <br /> est. Aliquam in justo varius,
        sagittis neque ut, malesuada leo. Aliquam in justo
        varius,<br /> sagittis neque ut, malesuada leo.
      </p>
{/* Details */}
<div className="mt-[30px]">

  {/* Info */}
  <div className="flex gap-[24px] text-[14px]">

    <div>
      <p className="text-[#999]">Author</p>
      <h3 className="font-semibold mt-1 text-[#000000]">Robert T. Kiyosaki</h3>
    </div>

    <div>
      <p className="text-[#999]">Publication Year</p>
      <h3 className="font-semibold mt-1 text-[#000000]">1997</h3>
    </div>

    <div>
      <p className="text-[#999]">Book Type</p>
      <h3 className="font-semibold mt-1 text-[#000000]">101</h3>
    </div>

    <div>
      <p className="text-[#999]">Pages</p>
      <h3 className="font-semibold mt-1 text-[#000000]">336</h3>
    </div>

    <div>
      <p className="text-[#999]">Language</p>
      <h3 className="font-semibold mt-1 text-[#000000]">English</h3>
    </div>

  </div>

  {/* Rating */}
  <div className="flex items-center gap-3 mt-[25px]">
  <div className="rating">
  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
</div>


    <span className="text-[#888]">
      (210 Review)
    </span>

    <div className="flex gap-[12px]">
  <div className="flex w-[100px] h-[35px] border-1 border-[#22222233] items-center px-[12px] py-[9px] gap-[8px] bg-[#ffffff] rounded-[8px] ml-[440px]  hover:bg-rose-400 hover:scale-110 transition duration-300">
    <img src="/public/Vector (7).svg" alt="" className="w-[16px] h-[16px]"/>
    <h3 className="text-[#25D994] text-[14px] font-normal">In Stock</h3>
  </div>

    <div className="flex w-[181px] h-[35px] border-1 border-[#22222233] items-center px-[12px] py-[9px] gap-[8px] bg-[#ffffff] rounded-[8px]   hover:bg-rose-400 hover:scale-110 transition duration-300">
    <img src="/public/shipping-fast 1.svg" alt="" className="w-[16px] h-[16px]"/>
    <h3 className="text-[#9999] text-[14px] font-normal">Free Shipping Today</h3>
  </div>
  </div>
  </div>

  
  <div className="flex gap-2 mt-[16px] items-center">
    <p className="text-[18px] font-normal text-[#999]">
      Rate:</p> <span className="text-[#000000] font-semibold text-[18px]">4.2</span>

 <div className="flex w-[167px] h-[35px] border-1 border-[#22222233] items-center px-[12px] py-[9px] gap-[8px] bg-[#ffffff] rounded-[8px] ml-[720px]  hover:bg-rose-400 hover:scale-110 transition duration-300">
    <h3 className="text-[#EAA451] text-[14px] font-normal">Discount code: Ne212</h3>
  </div>
      
 </div>
  <div className="flex items-center gap-4 mt-[30px]">
    <h2 className="text-[42px] font-bold text-[#000000]">$40.00</h2>

    <span className="text-[25px] text-[#999] line-through">
      $40.00
    </span>

 <div className="flex items-center gap-[12px] mt-[20px] ml-[470px]">
            <button 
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

<div className="flex items-center justify-between w-[114px] h-[41px] -ml-[440px] mt-[30px]">
      <button
        onClick={() => count > 1 && setCount(count - 1)}
        className="w-7 h-7 rounded-full text-[20px] items-center border-2 border-[#E91E63] text-[#E91E63] flex items-center justify-center"
      >
        -
      </button>
      <span className="text-xl font-bold text-[#000000]">{count}</span>
      <button
        onClick={() => setCount(count + 1)}
        className="w-7 h-7 rounded-full items-center border-2 border-[#E91E63] text-[#E91E63] text-[20px] flex items-center justify-center"
      >
        +
      </button>

    </div>

  </div>
</div>

</div>

  </div>


  <div className="flex gap-[16px] -mt-[26px]">
  <div className="w-[72px] h-[128px] ml-[60px] -mt-[10px]
border-1 border-pink-700 px-[10px] py-[10px]">
<img src="/public/img1.png" alt="" className="w-[62px] h-[108px]"/>
</div>
<img src="/public/f28cf05ff44dd60c1e6c9b8eb5821af0629ee4d0.jpg" alt="" className="w-[62px] h-[108px]"/>

<img src="/public/img1.png" alt="" className="w-[62px] h-[108px]"/>

</div>


<div className="flex gap-[80px] mt-[70px] px-[60px] ">
  <h1 className="text-[#000000] text-[26px] font-bold ">Product Details</h1>
    <h1 className="text-[#9999]  text-[26px] font-bold">Customer Reviews</h1>
  <h1 className="text-[#9999]  text-[26px] font-bold">Recomended For You</h1>

</div>


<div className="relative w-[1300px] ml-[60px] h-[2px] bg-gray-300 mt-[25px]">
  <div className="absolute left-0 top-0 h-full w-[210px] bg-yellow-500"></div>
</div>

<div className="flex items-baseline gap-2 px-[60px] mt-[40px]">
  <span className="text-[#000000] font-bold text-[24px]">Book Title :</span>
  <span className="text-[#000000] text-[20px]">Rich Dad And Poor Dad</span>
</div>

<div className="flex items-baseline gap-2 px-[60px] mt-[16px]">
  <span className="text-[#000000] font-bold text-[24px]">Author : </span>
  <span className="text-[#000000] text-[20px]">Robert T. Kiyosaki</span>
</div>

<div className="flex items-baseline gap-2 px-[60px] mt-[16px]">
  <span className="text-[#000000] font-bold text-[24px]">Publication Date : </span>
  <span className="text-[#000000] text-[20px]">1997</span>
</div>


<div className="flex items-baseline gap-2 px-[60px] mt-[16px]">
  <span className="text-[#000000] font-bold text-[24px]">ASIN :  </span>
  <span className="text-[#000000] text-[20px]">B09TWSRMCB</span>
</div>


<div className="flex items-baseline gap-2 px-[60px] mt-[16px]">
  <span className="text-[#000000] font-bold text-[24px]">Language : </span>
  <span className="text-[#000000] text-[20px]">English</span>
</div>

<div className="flex items-baseline gap-2 px-[60px] mt-[16px]">
  <span className="text-[#000000] font-bold text-[24px]">Publisher :  </span>
  <span className="text-[#000000] text-[20px]">Printer</span>
</div>

<div className="flex items-baseline gap-2 px-[60px] mt-[16px]">
  <span className="text-[#000000] font-bold text-[24px]"> Pages : </span>
  <span className="text-[#000000] text-[20px]">336</span>
</div>

<div className="flex items-baseline gap-2 px-[60px] mt-[16px]">
  <span className="text-[#000000] font-bold text-[24px]">Book Format : </span>
  <span className="text-[#000000] text-[20px]">Hard Cover</span>
</div>

<div className="flex items-baseline gap-2 px-[60px] mt-[16px]">
  <span className="text-[#000000] font-bold text-[24px]"> Best Seller Rank : </span>
  <span className="text-[#000000] text-[20px]">#3</span>
</div>
</section>
  )
}

export default ProductDetail