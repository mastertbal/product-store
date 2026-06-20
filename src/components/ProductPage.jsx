import ProductCard from "./ProductCard";

function ProductPage({products}) {
    return (
        <section className="product-section">
            <h2>Below are our wonderful products</h2>
            <div className="product-card-group">
                {products.map( (product, index, _) => (<ProductCard key={index} name={product.name} price={product.price} category={product.category} inStock={product.inStock}/>))}
            </div>
        </section>
    );
}

export default ProductPage;