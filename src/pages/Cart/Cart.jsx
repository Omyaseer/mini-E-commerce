import Cart2 from "../../components/Card2/index"
import CartCard from "../../components/CartCard/index"


export default function Cart(){
    return(
        <section className="bg-white min-h-screen w-full pt-6 text-black">
            <div className="container px-3 md:px-0 xl:max-w-7xl lg:max-w-4xl md:max-w-2xl mx-auto pt-6">
                <h1 className="text-3xl font-semibold mb-10">Shopping Cart</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             
                <Cart2 />
                
                <CartCard />
                 </div>
            </div>
           

        </section>
    )
}