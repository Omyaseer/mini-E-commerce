import { BsShop } from "react-icons/bs";
import { GoVerified } from "react-icons/go";

export default function Card1() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="grid grid-cols-3  gap-4 ">
        <div className="bg-gray-200 justify-center items-center flex rounded-md ">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
          >
            <path
              fill="#797979"
              d="M21.6 11.22L17 7.52V5a1.91 1.91 0 0 0-1.81-2H3.79A1.91 1.91 0 0 0 2 5v10a2 2 0 0 0 1.2 1.88a3 3 0 1 0 5.6.12h6.36a3 3 0 1 0 5.64 0h.2a1 1 0 0 0 1-1v-4a1 1 0 0 0-.4-.78M20 12.48V15h-3v-4.92ZM7 18a1 1 0 1 1-1-1a1 1 0 0 1 1 1m5-3H4V5h11v10Zm7 3a1 1 0 1 1-1-1a1 1 0 0 1 1 1"
            />
          </svg>
        </div>
        <div className="col-span-2">
            <h2 className="text-gray-300 font-semibold">Free Delivery</h2>
            <p className="text-black text-sm">1-2 day </p>
        </div>
      </div>

      <div className="grid grid-cols-3  gap-4 ">
        <div className="bg-gray-200 justify-center items-center flex rounded-md ">
         <BsShop className="text-gray-600 text-2xl" />
        </div>
        <div className="col-span-2">
            <h2 className="text-gray-300 font-semibold">In Stock </h2>
            <p className="text-black text-sm">Today  </p>
        </div>
      </div>

      <div className="grid grid-cols-3  gap-4 ">
        <div className="bg-gray-200 justify-center items-center flex rounded-md ">
         <GoVerified className="text-gray-600 text-2xl"/>
        </div>
        <div className="col-span-2">
            <h2 className="text-gray-300 font-semibold">Guaranteed </h2>
            <p className="text-black text-sm">1 year </p>
        </div>
      </div>
    </div>
  );
}
