import { Link } from "react-router-dom";


export default function CartCard(){
    return(
        <div className="container border  border-gray-300 p-14 rounded-md mb-10">
            <div className="flex flex-col gap-8">
                <h1 className="font-semibold ">Order Summary</h1>

                <form className="flex flex-col gap-5">
                    <div className="flex flex-col gap-4">
                        <label htmlFor="" className="font-light text-black italic">Discount code / Promo code</label>
                        <input type="text" placeholder="cart" className="p-3 border border-gray-300 outline-0 " />
                    </div>
                    <div className="flex flex-col gap-4">
                        <label htmlFor="" className="font-light text-black italic">Your bonus card number</label>
                        <div className="flex justify-between border p-1 border-gray-300 w-full">
                            <input type="text" placeholder="cart" className="p-2 outline-0 " />
                            <button className=" text-black border cursor-pointer border-black rounded-md font-bold px-4 py-1 m-2 ml-4 hover:bg-black hover:text-white">Apply</button>
                        </div>
                    </div>
                </form>
                <div className="flex justify-between text-black">
                    <h1 className="font-semibold">Subtotal</h1>
                    <h1 className="font-semibold">$250.00</h1>
                </div>
                <div className="flex justify-between text-black">
                    <h1 className="font-semibold">Estimated Tax</h1>
                    <h1 className="font-semibold">$50</h1>
                </div>
                <div className="flex justify-between text-black">
                    <h1 className="font-semibold">Estimated shipping & Handling</h1>
                    <h1 className="font-semibold">$29</h1>
                </div>
                <div className="flex justify-between text-black">
                    <h1 className="font-semibold">Total</h1>
                    <h1 className="font-semibold">$2426</h1>
                </div>
                <Link to="/checkout" className="bg-black mt-4 text-white text-center w-full py-3 rounded-md font-bold cursor-pointer hover:bg-white hover:text-black hover:border hover:border-black">Checkout</Link>
            </div>
            

        </div>
    )
}