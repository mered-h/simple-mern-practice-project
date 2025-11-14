import Product from "./Product.jsx";
import { useEffect, useState } from "react";
import "./productsList.css";

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  let tempList = [];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/products");
        const resJson = await res.json();
        setProducts(resJson.data);
      } catch (error) {
        console.log("Error fetching data", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const deleteProduct = async (productId, index) => {
    try {
      const res = await fetch(
        `http://localhost:8000/api/products/${productId}`,
        {
          method: "DELETE",
        }
      );
    } catch (error) {
      console.log("error when deleting a product", error.message);
    } finally {
      console.log(index);
      tempList = products;
      setProducts(tempList.slice(index, 1));
    }
  };

  return (
    <>
      <section id="products" className="products">
        {products.map((product, index) => (
          <Product
            key={product._id}
            product={product}
            index={index}
            deleteProduct={deleteProduct}
          />
        ))}
      </section>
    </>
  );
};

export default ProductsList;
