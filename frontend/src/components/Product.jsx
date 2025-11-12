import { FaEdit, FaTrash } from "react-icons/fa";
import "./product.css";

const Product = ({ name, price, imagePath }) => {
  return (
    <>
      <div className="product">
        <img src={imagePath} alt={name} />
        <h3>{name}</h3>
        <p>{price}</p>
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
