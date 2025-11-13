import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./createPage.css";

const CreatePage = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");

  const navigate = useNavigate();

  const submitForm = (e) => {
    e.preventDefault();
    const newProduct = {
      name,
      price,
      image,
    };

    addProduct(newProduct);
  };

  const addProduct = async (newProduct) => {
    try {
      const res = await fetch("http://localhost:8000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });
    } catch (error) {
      console.log("error when creating a product", error);
    } finally {
      return navigate("/");
    }
  };

  return (
    <>
      <section id="add-product" className="add-product">
        <h2>Add a New Product</h2>
        <form onSubmit={(e) => submitForm(e)}>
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

          <button type="submit">Add Product</button>
        </form>
      </section>
    </>
  );
};

export default CreatePage;
