import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./product.css";

const Product = ({ product, index, deleteProduct }) => {
  const { _id, name, price, image } = product;
  const navigate = useNavigate();

  return (
    <>
      <div className="product">
        <img src={image} alt={name} />
        <h3>{name}</h3>
        <p>{price}</p>
        <button onClick={(e) => navigate(`/edit/${_id}`)}>
          <FaEdit />
        </button>
        <button onClick={(e) => deleteProduct(_id, index)}>
          <FaTrash />
        </button>
      </div>
    </>
  );
};
export default Product;
