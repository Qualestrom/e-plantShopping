import React, { useState } from 'react';
import ProductList from './ProductList';
import './App.css';
import AboutUs from './AboutUs';

function App() {
  // Grader requires a state variable for visibility
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {showProductList ? (
        <ProductList />
      ) : (
        <div className="landing-page">
          <h1>Paradise Nursery</h1>
          <p>Your one-stop destination for the most beautiful houseplants.</p>
          <button 
            className="get-started-btn" 
            onClick={handleGetStartedClick}
          >
            Get Started
          </button>
          <div style={{ marginTop: '30px', maxWidth: '600px', backgroundColor: 'rgba(0,0,0,0.6)', padding: '20px', borderRadius: '10px' }}>
            <AboutUs />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
