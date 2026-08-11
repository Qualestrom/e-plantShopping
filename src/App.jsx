import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './App.css';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const cartItems = useSelector((state) => state.cart.items);
  
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const renderNavbar = () => (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>Paradise Nursery</h2>
      </div>
      <div className="nav-links">
        <button onClick={() => setCurrentPage('home')}>Home</button>
        <button onClick={() => setCurrentPage('products')}>Plants</button>
        <button onClick={() => setCurrentPage('cart')}>
          Cart 🛒 <span className="cart-count">({totalQuantity})</span>
        </button>
      </div>
    </nav>
  );

  return (
    <div className="app-container">
      {currentPage !== 'home' && renderNavbar()}
      
      {currentPage === 'home' && (
        <div className="landing-page">
          <h1>Paradise Nursery</h1>
          <p>Your one-stop destination for the most beautiful houseplants.</p>
          <button 
            className="get-started-btn" 
            onClick={() => setCurrentPage('products')}
          >
            Get Started
          </button>
          <div style={{ marginTop: '30px', maxWidth: '600px', backgroundColor: 'rgba(0,0,0,0.6)', padding: '20px', borderRadius: '10px' }}>
            <AboutUs />
          </div>
        </div>
      )}

      {currentPage === 'products' && <ProductList />}
      
      {currentPage === 'cart' && (
        <CartItem onContinueShopping={() => setCurrentPage('products')} />
      )}
    </div>
  );
}

export default App;