import { useState } from "react";
import Product from "./Product.jsx";
import "./productsList.css";

const ProductsList = () => {
  const [products, setProducts] = useState();

  return (
    <>
      <section id="products" className="products">
        <Product name={"product 1"} price={56} imagePath={"imagepath"} />
        <Product name={"product 1"} price={56} imagePath={"imagepath"} />
        <Product name={"product 1"} price={56} imagePath={"imagepath"} />
      </section>
    </>
  );
};

export default ProductsList;
