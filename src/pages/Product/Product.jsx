import Card1 from "../../components/Card1/index.jsx";
import Box from "../../components/Box/index.jsx";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
// import { toast } from "react-toastify";


export default function Product() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${productId}`)
      .then((res) => res.json())
      .then((product) => {
        setProduct(product);
        setLoading(false); 
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [productId]);


  if (loading) {
    return <div className="text-center mt-10 text-red-400">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="text-center bg-white flex flex-col min-h-screen w-full mt-10 text-red-400"><h2></h2>Product not found</div>
    );
  }

  return (
    <section className="bg-white flex flex-col min-h-screen w-full pt-">
      <div className="container px-3 md:px-0 xl:max-w-7xl lg:max-w-4xl md:max-w-2xl mx-auto pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="mx-auto">
            <img
              src={product.thumbnail}
              alt={product.title}
              className=" bg-center w-lg h-65 object-contain sm:h-80 md:h-105 lg:h-112.5]"
            />
          </div>

          <div className="text-black flex flex-col gap-5">
            <h1 className="text-3xl font-bold">{product.title}</h1>
            <p className="text-2xl">
              ${product.discountPercentage}{" "}
              <span className="text-gray-300 line-through">
                ${product.price}
              </span>
            </p>
            <p className="text-gray-400">{product.description}</p>

            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white border border-black py-3 px-1.5 text-md rounded-md cursor-pointer hover:bg-blue-400 hover:border-0">
                Add To Wishlist
              </button>
              <button
         
                className="bg-black py-3 px-1.5 text-md text-white rounded-md cursor-pointer hover:bg-blue-300"
              >
                Add To Cart
              </button>
            </div>

            <Card1 />
          </div>
        </div>
        <Box />
      </div>
    </section>
  );
}
