import { FaFacebook, FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
import { FaTwitter } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="bg-black pb-6">
      <div className="container px-3 md:px-0 xl:max-w-7xl lg:max-w-4xl md:max-w-2xl mx-auto pt-6 ">
        <div className=" grid grid-cols-1 md:grid-cols-3 p-8 gap-6">
          <div className="text-white text-sm ">
            <img src="./Logo1.png" alt="logo" className="pb-8"/>
            <p className="text-base/8">
              We are a residential interior design firm located in Portland. Our
              boutique-studio offers more than
            </p>
          </div>

          <div className="text-white text-sm flex flex-col gap-6">
            <h2 className="text-2xl pb-3">Services</h2>
            <ul className="flex flex-col gap-6">
              <li>Bonus program</li>
              <li>Gift cards</li>
              <li>Credit and payment</li>
              <li>Service contracts</li>
              <li>Non-cash account</li>
              <li>Payment</li>
            </ul>
          </div>

          <div className="text-white text-sm flex flex-col gap-6">
            <h2 className="text-2xl pb-3">Assistance to the buyer</h2>
            <ul className="flex flex-col gap-6">
              <li>Find an order</li>
              <li>Terms of delivery</li>
              <li>Exchange and return of goods</li>
              <li>Guarantee</li>
              <li>Frequently asked questions</li>
              <li>Terms of use of the site</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-10 p-8">
            <FaTwitter className="text-3xl text-white cursor-pointer hover:text-blue-500"/>
            <FaFacebook className="text-3xl cursor-pointer hover:text-blue-500"/>
            <SiTiktok className="text-3xl cursor-pointer hover:text-gray-500"/>
            <FaInstagram className="text-3xl cursor-pointer hover:text-red-300"/>
        </div>
      </div>
    </footer>
  );
}
