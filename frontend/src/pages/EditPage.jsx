const EditPage = () => {
  return (
    <>
      <section id="edit-product" className="edit-product">
        <h2>Edit Product</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Product Name:</label>
            <input
              type="text"
              id="name"
              name="name"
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
