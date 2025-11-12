import ProductsList from "../components/ProductsList.jsx";
import "./homepage.css";

import { useEffect, useState } from "react";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <>
      <section id="home" className="hero">
        <h1>Welcome to MyShop</h1>
        <p>Your one-stop shop for quality products.</p>
      </section>

      <ProductsList products={products} />
    </>
  );
};

export default HomePage;
