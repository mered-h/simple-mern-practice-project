import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import CreatePage from "./pages/CreatePage.jsx";
import EditPage from "./pages/EditPage.jsx";
import NavBar from "./components/NavBar.jsx";

function App() {
  const addProduct = async (newProduct) => {
    const res = await fetch("http://localhost:8000/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });
    return;
  };

  const editProduct = async (newProduct, productId) => {
    const res = await fetch(`http://localhost:8000/api/products/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });
    return;
  };

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/create"
          element={<CreatePage addProduct={addProduct} />}
        />
        <Route
          path="/edit/:id"
          element={<EditPage editProduct={editProduct} />}
        />
      </Routes>
    </>
  );
}

export default App;
