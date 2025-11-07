import { FaEdit, FaTrash } from "react-icons/fa";
import "./product.css";

const Product = () => {
  return (
    <>
      <div className="product">
        <img
          src="https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=813"
          alt="Product 1"
        />
        <h3>Product One</h3>
        <p>$29.99</p>
        <button>
          <FaEdit />
        </button>
        <button>
          <FaTrash />
        </button>
      </div>
    </>
  );
};
export default Product;
