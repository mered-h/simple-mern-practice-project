import { FaEdit, FaTrash } from "react-icons/fa";
import "./product.css";
import { useNavigate } from "react-router-dom";

const Product = ({ product }) => {
  const { _id, name, price, image } = product;
  const navigate = useNavigate();

  const onDeleteClicked = (productId) => {
    deleteProduct(productId);

    navigate("/");
  };

  const deleteProduct = async (productId) => {
    try {
      const res = await fetch(
        `http://localhost:8000/api/products/${productId}`,
        {
          method: "DELETE",
        }
      );
    } catch (error) {
      console.log("error when deleting a product");
    }
  };

  return (
    <>
      <div className="product">
        <img src={image} alt={name} />
        <h3>{name}</h3>
        <p>{price}</p>
        <button>
          <FaEdit />
        </button>
        <button onClick={(e) => onDeleteClicked(_id)}>
          <FaTrash />
        </button>
      </div>
    </>
  );
};
export default Product;
