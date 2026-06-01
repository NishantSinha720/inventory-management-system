import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>Inventory Management System</h1>

        <nav>
          <Link to="/">Products</Link> |{" "}
          <Link to="/customers">Customers</Link> |{" "}
          <Link to="/orders">Orders</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;