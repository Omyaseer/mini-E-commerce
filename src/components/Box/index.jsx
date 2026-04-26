import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Box() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then(({ products }) => {
        setProducts(products);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="mt-20">
      <h1 className="text-black mb-3">Related Products</h1>
      <div className="p-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* we use slice to show only 4 products */}
        {products.slice(0, 4).map((product) => (
          <Link
            to={`/${product.id}`}
            key={product.id}
            className="flex flex-col gap-2 p-5 bg-gray-100 rounded-md "
          >
            <img src={product.thumbnail} alt={product.name} />
            <h2 className="text-black">{product.name}</h2>
            <p className="text-black">${product.price}</p>
            <button className="bg-black py-3 px-1.5 text-md  rounded-md cursor-pointer hover:bg-cyan-200 hover:text-black">
              Add To Cart
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}
