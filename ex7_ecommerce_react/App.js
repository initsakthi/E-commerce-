import React, { useState, useEffect } from "react";
import './App.css';

const SimpleEcommerce = () => {
  const [products, setProducts] = useState([
    { id: 1, name: "Apple", price: 1, stock: 10, img: "1jpeg.jpeg" },
    { id: 2, name: "Orange", price: 0.5, stock: 20, img: "2.jpeg" },
    { id: 3, name: "PineApple", price: 0.8, stock: 15, img: "3.jpeg" }
  ]);

  const [cart, setCart] = useState([]);
  const [selectedCurrency, setSelectedCurrency] = useState("INR");
  const [exchangeRates, setExchangeRates] = useState({});

  // Fetch exchange rates on component mount
  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
      .then(response => response.json())
      .then(data => setExchangeRates(data.rates));
  }, []);

  const getExchangeRate = () => exchangeRates[selectedCurrency] || 1;

  const handleAddToCart = (product) => {
    if (product.stock === 0) {
      alert("Sorry, this item is out of stock!");
      return;
    }

    setCart([...cart, { ...product }]);
    setProducts(products.map(p =>
      p.id === product.id ? { ...p, stock: p.stock - 1 } : p
    ));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0) * getExchangeRate();
  };

  const handlePurchase = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const totalAmount = calculateTotal();
    alert(`You purchased items for ${selectedCurrency} ${totalAmount.toFixed(2)}`);
    setCart([]);
  };

  return (
    <div className="fruit-store">
      <h2><center>Fruit Store</center></h2>

      <h3>Products</h3>
      <ul>
        {products.map(product => (
          <li key={product.id}>
            <img src={product.img} alt={product.name} width="50" height="50" />
            <div>
              <strong>{product.name}</strong><br />
              {selectedCurrency} {(product.price * getExchangeRate()).toFixed(2)} ({product.stock} available)
            </div>
            <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
          </li>
        ))}
      </ul>

      <h3>Cart</h3>
      {cart.length === 0 ? <p>Your cart is empty</p> : (
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - {selectedCurrency} {(item.price * getExchangeRate()).toFixed(2)}
            </li>
          ))}
        </ul>
      )}

      <div className="total">
        Total: {selectedCurrency} {calculateTotal().toFixed(2)}
      </div>
      <button onClick={handlePurchase}>Buy</button>

      <div className="currency">
        <label>Select Currency: </label>
        <select value={selectedCurrency} onChange={e => setSelectedCurrency(e.target.value)}>
          {Object.keys(exchangeRates).map(currency => (
            <option key={currency} value={currency}>{currency}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SimpleEcommerce;
