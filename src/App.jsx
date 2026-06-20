import { useState } from "react";
import PageHeader from "./components/PageHeader";
import ProductPage from "./components/ProductPage";
import ProductFooter from "./components/ProductFooter";
const products = [
    {name: 'Dell N5050', price: 467, category: 'Electronics', inStock: false},
    {name: 'Glass Door', price: 214, category: 'Furniture', inStock: false},
    {name: 'Free T-shirt', price: 67, category: 'Clothing', inStock: false},
    {name: 'Goldmane Watch', price: 324, category: 'Assets', inStock: true}
];

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="main">
      <PageHeader
        storeName="CicilyAZ Hub"
        tagline="Welcome to an e-commerce hub where everything you need is available at any quantity you want at highly competitive pricing"
        noOfProducts={products.length}
      />
      <ProductPage products={products}/>
      <ProductFooter footerText="2025 CicilyAZ Hub. Built with React by MASTER-TBAL"/>
    </div>
  );
}

export default App;
