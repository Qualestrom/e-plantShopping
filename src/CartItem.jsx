import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = ({ onContinueShopping }) => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total cart amount
  const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    alert('Checkout Coming Soon!');
  };

  return (
    <div className="cart-page">
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Your Shopping Cart</h2>
      
      {cartItems.length === 0 ? (
        <p style={{ textAlign: 'center' }}>Your cart is empty.</p>
      ) : (
        <div className="product-grid">
          {cartItems.map((item) => (
            <div key={item.name} className="cart-item-card">
              <img src={item.thumbnail} alt={item.name} />
              <h4>{item.name}</h4>
              <p>Unit Price: ${item.price.toFixed(2)}</p>
              
              <div className="cart-controls">
                <button onClick={() => dispatch(updateQuantity({ name: item.name, amount: -1 }))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(updateQuantity({ name: item.name, amount: 1 }))}>+</button>
              </div>
              
              <p><strong>Subtotal: ${(item.price * item.quantity).toFixed(2)}</strong></p>
              
              <button 
                className="delete-btn" 
                onClick={() => dispatch(removeItem({ name: item.name }))}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-summary">
        <h3>Total Cart Amount: ${totalAmount.toFixed(2)}</h3>
        <button className="continue-btn" onClick={onContinueShopping}>Continue Shopping</button>
        <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
      </div>
    </div>
  );
};

export default CartItem;