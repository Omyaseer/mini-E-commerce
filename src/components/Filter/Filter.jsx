import { IoIosArrowUp } from "react-icons/io";
import { RiSearchLine } from "react-icons/ri";
import { useState } from "react";


export default function Filter({ setSearch, search }) {

  const [isopen, setIsOpen] = useState(false);
  const handleFilterToggle = () => {
    
   setIsOpen(!isopen);
  };


  return (
    <div>
      <button
        onClick={handleFilterToggle}
        type="button"
        className="flex  justify-between p-3 w-full mb-4 border cursor-pointer border-gray-300 rounded-md items-center text-black"
      >
        <h1>Filter</h1>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <path
            fill="none"
            stroke="#000"
            strokeLinecap="round"
            strokeWidth="1"
            d="M20 6H10m0 0a2 2 0 1 0-4 0m4 0a2 2 0 1 1-4 0m0 0H4m16 6h-2m0 0a2 2 0 1 0-4 0m4 0a2 2 0 1 1-4 0m0 0H4m16 6H10m0 0a2 2 0 1 0-4 0m4 0a2 2 0 1 1-4 0m0 0H4"
          />
        </svg>
      </button>

      <div className={`${isopen ? "flex" : "hidden"} flex-col`} >
        <div className="flex justify-between  text-black border-gray-300 pb-4 ">
          <div>
            {" "}
            <h1>Categories</h1>
          </div>
          <IoIosArrowUp />
        </div>

        <form className="text-black p-3 hidden md:flex flex-col gap-2">
          <div className="flex items-center gap-3 px-4 grow focus-within:border-black bg-gray-100 rounded-md overflow-hidden">
            <RiSearchLine className="text-xl text-black" />
            <input
              onChange={(e) => setSearch(e.target.value)}
              value={ search }
              type="search"
              placeholder="Search"
              className="grow bg-transparent outline-none text-black placeholder:text-gray-400 p-2.5"
            />
          </div>

          <div className="flex gap-3">
            <input
              type="checkbox"
              name="smartphones"
              id="smartphones"
              className="accent-white"
            />
            <label htmlFor="smartphones">smartphones</label>
          </div>
          <div className="flex gap-3">
            <input
              type="checkbox"
              name="laptops"
              id="laptops"
              className="accent-white"
            />
            <label htmlFor="laptops">laptops</label>
          </div>
          <div className="flex gap-3">
            <input
              type="checkbox"
              name="skincare"
              id="skincare"
              className="accent-white"
            />
            <label htmlFor="skincare">skincare</label>
          </div>
          <div className="flex gap-3">
            <input
              type="checkbox"
              name="sunglasses"
              id="sunglasses"
              className="accent-white"
            />
            <label htmlFor="sunglasses">sunglasses</label>
          </div>
          <div className="flex gap-3">
            <input
              type="checkbox"
              name="motorcycle"
              id="motorcycle"
              className="accent-white"
            />
            <label htmlFor="motorcycle">motorcycle</label>
          </div>
          <div className="flex gap-3">
            <input
              type="checkbox"
              name="lighting"
              id="lighting"
              className="accent-white"
            />
            <label htmlFor="lighting">lighting</label>
          </div>
          <div className="flex gap-3">
            <input
              type="checkbox"
              name="furniture"
              id="furniture"
              className="accent-white"
            />
            <label htmlFor="furniture">furniture</label>
          </div>
          <div className="flex gap-3">
            <input
              type="checkbox"
              name="women-bags"
              id="women-bags"
              className="accent-white"
            />
            <label htmlFor="women-bags">women bags</label>
          </div>
          <div className="flex gap-3">
            <input
              type="checkbox"
              name="men-shirts"
              id="men-shirts"
              className="accent-white"
            />
            <label htmlFor="men-shirts">men shirts</label>
          </div>
        </form>
      </div>
    </div>
  );
}
