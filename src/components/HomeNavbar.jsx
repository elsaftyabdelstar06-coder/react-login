
function HomeNavbar() {
  return (
 

    <section className="relative">
  
      <img
        src="/533643aa8db82414f48d43a992d009dda3961386.png"
        alt="Library"
        className="w-full h-[804px] object-cover scale-x-[-1] brightness-35"
      />

    
      <nav className="absolute w-full px-[140px] top-0 left-0 py-[30px] bg-[#ffffff22] backdrop-blur-[2px] z-50">
        <div
          className="flex items-center h-[50px] justify-between text-white"
          style={{ fontFamily: "Roboto" }}
        >
          
          <div className="flex items-center">
          
            <div className="flex items-center gap-[8px]">
              <img src="/Vector (3).svg" alt="logo" />
              <h1 className="text-[16px] font-normal">Bookshop</h1>
            </div>

            <div className="h-8 w-[2px] bg-[#ffffff77] mx-[24px]"></div>

          
            <ul className="flex gap-[40px] text-[18px] font-semibold">
              <li className="relative pb-1 hover:text-purple-400 transition after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-purple-400 after:transition-all after:duration-300 hover:after:w-full">
                <a href="Home">Home</a>
              </li>

              <li className="relative pb-1 hover:text-purple-400 transition after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-purple-400 after:transition-all after:duration-300 hover:after:w-full">
                <a href="Books">Books</a>
              </li>

              <li className="relative pb-1 hover:text-purple-400 transition after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-purple-400 after:transition-all after:duration-300 hover:after:w-full">
                <a href="#">About us</a>
              </li>
            </ul>
          </div>

        
          <div className="flex gap-[12px]">
            <a href="/Login"
              className="bg-[#D9176C] text-white px-[18px] py-[12px] rounded-lg font-medium
              transition-all duration-300 hover:scale-105 hover:shadow-md"
            >
              Log In
            </a>

            <button
              className="bg-white text-[#D9176C] px-[18px] py-[12px] rounded-lg font-medium
              transition-all duration-300 hover:scale-105 hover:shadow-md"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      
      <div className="absolute inset-0 flex flex-col items-center justify-center z-40">
      

      
        <div className="flex items-center w-[563px] h-[59px] bg-white rounded-full overflow-hidden shadow-2xl">
          <input
            type="text"
            placeholder="Search"
            className="flex-1 h-full px-8 text-[20px] font-Regular leading-[100%] text-gray-500 outline-none"
          />

      
          <button className="px-6 text-gray-400">
      <svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
		<path d="M9 5a3 3 0 0 1 3-3a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3a3 3 0 0 1-3-3z" />
		<path d="M5 10a7 7 0 0 0 14 0M8 21h8m-4-4v4" />
	</g>
</svg>

          </button>

      
          <button className="w-[90px] h-full bg-[#D9176C] flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="white"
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
      </div>
    </section>


  );
}

export default HomeNavbar