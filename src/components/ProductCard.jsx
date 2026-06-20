import { useState } from "react";

function ProductCard({ name, price, category, inStock }) {
  const [cartCount, setCartCount] = useState(0);
  const nairaSymbol = "\u20A6";

  function handleRemove() {
    cartCount == 0 ? setCartCount(0) : setCartCount(prev => prev - 1);
  }

  return (
    <div className="product-card">
      <h3>Product Name: {name}</h3>
      <p>{`Price:  ${nairaSymbol}${price}`}</p>
      <p>Product Category: {category}</p>
      {inStock ? <p className="in-stock">Out of Stock</p> : <>
      <button className="btn" onClick={() => setCartCount(prev => prev + 1)}>
        {cartCount == 0 ? "Add to Cart" : `Added ${cartCount} times`}
      </button>
      <button onClick={handleRemove} className="btn">Remove from Cart</button>
      </>}
    </div>
  );
}

export default ProductCard;
