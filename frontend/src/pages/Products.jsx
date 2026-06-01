import { useEffect, useState } from "react";
import api from "../api";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <p>Name: {product.name}</p>
          <p>SKU: {product.sku}</p>
          <p>Price: {product.price}</p>
          <p>Stock: {product.stock_quantity}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Products;