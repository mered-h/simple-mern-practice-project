import { FaEdit, FaTrash } from "react-icons/fa";
import "./product.css";

const Product = ({ product }) => {
  const { _id, name, price, image } = product;
  return (
    <>
      <div className="product">
        <img src={image} alt={name} />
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
