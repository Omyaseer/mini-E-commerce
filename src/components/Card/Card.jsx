import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Card({ search }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then(({ products }) => {
        setProducts(products);
        setLoading(false);
      })
      .catch((err) => console.log(err));

  }, []);

    if (loading) {
    return <div className="text-center mt-10 text-red-400">Loading...</div>;
  }


  const filteredProducts = products.filter((product) => {
    if (!search) return true;
    return (
      product.price > Number(search) ||
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div>
      <h1 className="text-black">Available Products: ({filteredProducts.length})</h1>
       <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/${product.id}`}
              className="flex flex-col gap-2 p-5 bg-gray-100 rounded-md hover:scale-102 transition-all duration-300 hover:shadow-2xl"
            >
              <img src={product.thumbnail} alt={product.title} />
              <h2 className="text-black">{product.title}</h2>
              <p className="text-black">${product.price}</p>
              <button className="bg-black cursor-pointer py-3 px-1.5 text-md rounded-md text-white hover:bg-blue-600 transition-all duration-500">
                Add To Cart
              </button>
            </Link>
          ))
        ) : (
          <h2 className="text-black">
            No products found matching your search.
          </h2>
        )}
      </div>
    </div>
  );
}
