import { useNavigate, useParams } from "react-router-dom";
import "./editPage.css";
import { useEffect, useState } from "react";

const EditPage = ({ editProduct }) => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async (productId) => {
      try {
        const res = await fetch(
          `http://localhost:8000/api/products/${productId}`
        );
        const resJson = await res.json();
        console.log(productId);
        setName(resJson.data.name);
        setPrice(resJson.data.price);
        setImage(resJson.data.image);
      } catch (error) {}
    };
    fetchProduct(id);
  }, []);

  const submitData = (e) => {
    e.preventDefault();
    const newProduct = {
      name,
      price,
      image,
    };
    editProduct(newProduct, id);
    navigate("/");
  };

  return (
    <>
      <section id="edit-product" className="edit-product">
        <h2>Edit Product</h2>
        <form onSubmit={(e) => submitData(e)}>
          <div className="form-group">
            <label htmlFor="name">Product Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter product name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price ($):</label>
            <input
              type="number"
              id="price"
              name="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Image Link:</label>
            <input
              type="text"
              id="image"
              name="image"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Enter image URL"
              required
            />
          </div>

          <button type="submit">Edit Product</button>
        </form>
      </section>
    </>
  );
};
export default EditPage;
