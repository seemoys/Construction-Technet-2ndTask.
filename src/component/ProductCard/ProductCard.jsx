import "./ProductCard.css";

function ProductCard({ title,company,location,description,image}) {

    return (
        <>
            <div className="product-card">
                <img className="pro-img" src={image} alt="Sand Image" />
                <div className="product-info">
                    <h3 className="title">{ title}</h3>
                    <p className="cmp">{ company}</p>
                    <p className="loc">{ location}</p>
                    <p className="desc">{ description}</p>
                </div>
            </div>
        </>
    )

    
}
export default ProductCard;