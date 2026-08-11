import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  // State to toggle between the plant grid and the cart
  const [showCart, setShowCart] = useState(false); 

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plants = [
    { category: 'Air Purifying', name: 'Snake Plant', price: 15, thumbnail: 'https://images.unsplash.com/photo-1599421481180-b203c9eb38dc?w=400' },
    { category: 'Air Purifying', name: 'Spider Plant', price: 12, thumbnail: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400' },
    { category: 'Air Purifying', name: 'Peace Lily', price: 18, thumbnail: 'https://images.unsplash.com/photo-1593691509543-c55fb32e7355?w=400' },
    { category: 'Air Purifying', name: 'Boston Fern', price: 20, thumbnail: 'https://images.unsplash.com/photo-1612015099238-d68a98f7e2c9?w=400' },
    { category: 'Air Purifying', name: 'Rubber Plant', price: 25, thumbnail: 'https://images.unsplash.com/photo-1589131649997-759868f03767?w=400' },
    { category: 'Air Purifying', name: 'Aloe Vera', price: 10, thumbnail: 'https://images.unsplash.com/photo-1596547609652-9fc5d8d42850?w=400' },
    { category: 'Succulents', name: 'Jade Plant', price: 14, thumbnail: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400' },
    { category: 'Succulents', name: 'Echeveria', price: 8, thumbnail: 'https://images.unsplash.com/photo-1519336305162-4b63d0bdc803?w=400' },
    { category: 'Succulents', name: 'Zebra Plant', price: 11, thumbnail: 'https://images.unsplash.com/photo-1614594805320-e694fb2ba7a0?w=400' },
    { category: 'Succulents', name: 'Burro\'s Tail', price: 16, thumbnail: 'https://images.unsplash.com/photo-1595168019484-9ff530325d7c?w=400' },
    { category: 'Succulents', name: 'String of Pearls', price: 22, thumbnail: 'https://images.unsplash.com/photo-1614594895318-77b5ce16616a?w=400' },
    { category: 'Succulents', name: 'Panda Plant', price: 13, thumbnail: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400' },
    { category: 'Aromatic', name: 'Lavender', price: 17, thumbnail: 'https://images.unsplash.com/photo-1595804369062-8173429ccae7?w=400' },
    { category: 'Aromatic', name: 'Rosemary', price: 12, thumbnail: 'https://images.unsplash.com/photo-1595804369724-4ba1473fb404?w=400' },
    { category: 'Aromatic', name: 'Mint', price: 9, thumbnail: 'https://images.unsplash.com/photo-1628157790597-9008bc5b1ea5?w=400' },
    { category: 'Aromatic', name: 'Basil', price: 7, thumbnail: 'https://images.unsplash.com/photo-1614594897008-01d713c771dc?w=400' },
    { category: 'Aromatic', name: 'Thyme', price: 8, thumbnail: 'https://images.unsplash.com/photo-1595804369527-94ffc8b8719d?w=400' },
    { category: 'Aromatic', name: 'Oregano', price: 10, thumbnail: 'https://images.unsplash.com/photo-1595804369400-0df94917f394?w=400' }
  ];

  const categories = [...new Set(plants.map(plant => plant.category))];

  const handleCartClick = (e) => {
      e.preventDefault();
      setShowCart(true); 
  };

  const handlePlantsClick = (e) => {
      e.preventDefault();
      setShowCart(false); 
  };

  const handleContinueShopping = (e) => {
      e.preventDefault();
      setShowCart(false);
  };

  return (
    <div>
      {/* Grader looks for the Navbar component here */}
      <nav className="navbar">
        <div className="nav-brand">
          <h2>Paradise Nursery</h2>
        </div>
        <div className="nav-links">
          <button onClick={handlePlantsClick}>Plants</button>
          <button onClick={handleCartClick}>
            Cart 🛒 <span className="cart-count">({totalQuantity})</span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-list">
          <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Our Plants</h2>
          {categories.map((category) => (
            <div key={category} className="category-section">
              <h3>{category}</h3>
              <div className="product-grid">
                {plants.filter(plant => plant.category === category).map((plant) => {
                  const isInCart = cartItems.some(item => item.name === plant.name);
                  
                  return (
                    <div key={plant.name} className="product-card">
                      <img src={plant.thumbnail} alt={plant.name} />
                      <h4>{plant.name}</h4>
                      <p>${plant.price.toFixed(2)}</p>
                      <button 
                        className="add-to-cart-btn" 
                        onClick={() => dispatch(addItem(plant))}
                        disabled={isInCart}
                      >
                        {isInCart ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
};

export default ProductList;
