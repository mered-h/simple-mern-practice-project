import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import "./navbar.css";

const NavBar = () => {
  return (
    <nav>
      <div className="site-name">
        <Link to={"/"} id="home">
          MyShop
        </Link>
      </div>
      <ul>
        <li>
          <Link to={"/create"}>
            <FaPlus size={"24px"} />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
