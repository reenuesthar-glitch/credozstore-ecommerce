const CartCard = ({
  product,
  quantity,
  onAdd,
  onRemove,
  OnDelete,
  onFavorite,
}) => {
  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  const inStock = product.stock > 0;

  return (
    <div className="card mb-3 shadow-sm">
      <div className="row g-0 align-items-center">
        {/* Left: Product Image */}
        <div className="col-md-3 text-center p-2">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid rounded"
            style={{ maxHeight: "120px", objectFit: "contain" }}
          />
        </div>

        {/* Right: Product Info */}
        <div className="col-md-9">
          <div className="card-body">
            {/* Title + Price */}
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h5 className="card-title mb-0">{product.title}</h5>
                <small className="text-muted">{product.brand}</small>
              </div>
              <h5 className="text-success mb-0">₹{discountedPrice}</h5>
            </div>

            {/* Stock Status */}
            <div className="mt-2">
              {inStock ? (
                <span className="text-success">
                  <i className="bi bi-check-circle-fill me-1"></i> In Stock
                </span>
              ) : (
                <span className="text-danger">
                  <i className="bi bi-x-circle-fill me-1"></i> Out of Stock
                </span>
              )}
            </div>

            {/* Quantity Controls */}
            <div className="mt-3 d-flex align-items-center">
              <button
                className="btn btn-outline-secondary btn-sm me-2"
                onClick={onRemove}
              >
                <i className="bi bi-dash"></i>
              </button>
              <span className="fw-bold">{quantity}</span>
              <button
                className="btn btn-outline-secondary btn-sm ms-2"
                onClick={onAdd}
              >
                <i className="bi bi-plus"></i>
              </button>

              {/* Favorite Icon */}
              <button
                className="btn btn-outline-warning btn-sm ms-auto"
                onClick={onFavorite}
              >
                <i className="bi bi-heart"></i>
              </button>
              {/* Delete cart */}
              <button
                className="btn btn-outline-danger btn-sm ms-2"
                onClick={() => OnDelete(product)}
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
