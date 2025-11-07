import Product from "./Product.jsx";
import "./productsList.css";

const ProductsList = () => {
  return (
    <>
      <section id="products" className="products">
        <Product />
        <Product />
        <Product />
        <Product />
      </section>
    </>
  );
};

export default ProductsList;
