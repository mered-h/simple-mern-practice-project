import Product from "./Product.jsx";
import "./productsList.css";

const ProductsList = ({ products }) => {
  return (
    <>
      <section id="products" className="products">
        {products.map((product) => (
          <Product key={product._id} product={product} />
        ))}
      </section>
    </>
  );
};

export default ProductsList;
