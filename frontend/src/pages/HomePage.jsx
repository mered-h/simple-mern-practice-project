import ProductsList from "../components/ProductsList.jsx";
import "./homepage.css";

const HomePage = () => {
  return (
    <>
      <section id="home" className="hero">
        <h1>Welcome to MyShop</h1>
        <p>Your one-stop shop for quality products.</p>
      </section>

      <ProductsList />
    </>
  );
};

export default HomePage;
