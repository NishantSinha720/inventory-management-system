import { useState } from "react";
import api from "../api";

function Orders() {
  const [customerId, setCustomerId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");

  const createOrder = async () => {
    try {
      const res = await api.post("/orders", {
        customer_id: Number(customerId),
        product_id: Number(productId),
        quantity: Number(quantity)
      });

      alert(JSON.stringify(res.data));
    } catch (err) {
      alert("Order Failed");
      console.log(err);
    }
  };

  return (
    <div>
      <h1>Create Order</h1>

      <input
        placeholder="Customer ID"
        value={customerId}
        onChange={(e) => setCustomerId(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Product ID"
        value={productId}
        onChange={(e) => setProductId(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <br /><br />

      <button onClick={createOrder}>
        Create Order
      </button>
    </div>
  );
}

export default Orders;