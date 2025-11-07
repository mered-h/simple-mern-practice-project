import "./navbar.css";

const NavBar = () => {
  return (
    <nav>
      <div class="site-name">MyShop</div>
      <ul>
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#add-product">Add Product</a>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
