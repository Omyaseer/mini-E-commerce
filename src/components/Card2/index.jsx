import { IoCloseOutline } from "react-icons/io5";
import { HiMiniMinusSmall, HiMiniPlusSmall } from "react-icons/hi2";
import { useState } from "react";

export default function Card2() {
    const [count, setCount] = useState(1);
    const [remove, setRemove] = useState(false);

    if (remove) return null;

  return (
    <div className="container text-black ">
      <div className="flex border border-gray-200 p-5 items-center">
        <img className="h-36 p-3" src="./two.png" alt="" />
        <div className="flex justify-between w-full ml-4">
          <div className="flex flex-col  gap-10 font-bold  ">
            <h2 className="w-60">Apple iPhone 14 Pro Max 128Gb Deep Purple</h2>
            <p>₽ 121 990</p>
          </div>
          <div className="flex flex-col justify-between">
            <div className="flex justify-between gap-5 items-center">
              <h2 className="text-2xl">$5453</h2>
              <button className="cursor-pointer " onClick={() => setRemove(true)}><IoCloseOutline className="text-gray-500 text-2xl hover:text-red-600" /></button>
            </div>
            <div className="flex justify-between ">
              <button className="cursor-pointer" onClick={() => setCount(prev => (prev > 1 ? prev - 1 : 1))}>
                <HiMiniMinusSmall />
              </button>
              <span className="px-2 border border-gray-300">{count}</span>
              <button className="cursor-pointer"  onClick={() => setCount(count + 1)}>
                <HiMiniPlusSmall />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
