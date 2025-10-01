import { Link } from "react-router";

const ProductCard = ({ product, handleCart }) => {
  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="card h-100 shadow-sm">
      <Link
        to={`/category/${product.category}/${product.id}`}
        className="text-decoration-none text-dark"
      >
        <img
          src={product.thumbnail}
          className="card-img-top"
          alt={product.title}
          height={250}
        />
      </Link>
      <div className="card-body">
        <h5 className="card-title">
          {product.title.length > 20
            ? product.title.slice(0, 20) + "..."
            : product.title}
        </h5>
        <p className="card-text text-muted">{product.brand}</p>
        <p className="card-text">
          <strong>₹{discountedPrice}</strong>{" "}
          <span className="text-danger text-decoration-line-through">
            ₹{product.price}
          </span>
        </p>
        <p className="card-text">
          <span className="text-warning">
            {"★".repeat(Math.round(product.rating))}
          </span>
          <span className="text-muted"> ({product.rating})</span>
        </p>
        <button
          className="btn btn-outline-primary w-100"
          onClick={() => handleCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
