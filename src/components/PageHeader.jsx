function PageHeader({storeName, tagline, noOfProducts}) {
    return (
        <header>
            <h1>{storeName}</h1>
            <p>{tagline}</p>
            <h2>Total Products: {noOfProducts}</h2>
        </header>
    );
}

export default PageHeader;