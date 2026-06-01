import { useEffect, useState } from "react";
import api from "../api";

function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    api.get("/customers")
      .then((res) => setCustomers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Customers</h1>

      {customers.map((customer) => (
        <div key={customer.id}>
          <p>Name: {customer.name}</p>
          <p>Email: {customer.email}</p>
          <p>Phone: {customer.phone}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Customers;