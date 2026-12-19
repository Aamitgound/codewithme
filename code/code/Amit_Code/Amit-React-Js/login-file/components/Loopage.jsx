import { useState } from "react";

function Loopage() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const inCart = cart.find(item => item.id === product.id);

    if (inCart) {
      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const items = [
    { id: 1, itemName: "Apple", price: 100 },
    { id: 2, itemName: "Orange", price: 55 },
    { id: 3, itemName: "Mango", price: 80 },
    { id: 4, itemName: "Banana", price: 50 },
    { id: 5, itemName: "garps", price: 50 }
  ];

  return (
    <div className="p-5">
      <h1>Shop</h1>
      <div className="card ">

      {items.map(product => (
        <button
        key={product.id}
        onClick={() => addToCart(product)}
        className="btn btn-success m-2"
        >
          Add {product.itemName}
        </button>
      ))}
      </div>

      <h2 className="mt-4">Cart Items</h2>
      <ul>
        {cart.map(item => (
          <li key={item.id}>
            {item.itemName} - ₹{item.price} × {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Loopage;
