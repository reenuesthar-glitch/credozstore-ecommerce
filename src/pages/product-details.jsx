import { useParams } from "react-router";
import { PRODUCT } from "../mock/product";
import { useEffect, useState } from "react";
import { PRODUCTLIST } from "../mock/products";
import axios from "axios";
import AxiosInstance from "../API/axiosInstance";

const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const {
    title,
    description,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    sku,
    warrantyInformation,
    shippingInformation,
    availabilityStatus,
    returnPolicy,
    minimumOrderQuantity,
    meta,
    images,
    reviews,
    dimensions,
    weight,
  } = product || PRODUCT;
  const { id } = useParams();
  console.log(id);

  const fetchById = async () => {
    try {
      const response = await AxiosInstance.get(`/products/${id}`);
      setProduct(response.data);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    //fetch product details based on id
    fetchById();
  }, [id]);
  const discountedPrice = (price - (price * discountPercentage) / 100).toFixed(
    2
  );
  if (!product) {
    return (
      <div className="container my-5">
        <h3>Product not found</h3>
      </div>
    );
  }
  return (
    <div className="container my-5">
      <div className="row g-4">
        {/* Left Column: Product Image */}
        <div className="col-md-6 text-center">
          <img
            src={images[0]}
            alt={title}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        {/* Right Column: Product Info */}
        <div className="col-md-6">
          <h2 className="fw-bold">{title}</h2>
          <p className="text-muted">{description}</p>

          <div className="mb-3">
            <h4 className="text-success">₹{discountedPrice}</h4>
            <p className="text-danger">
              <del>₹{price}</del> ({discountPercentage}% off)
            </p>
          </div>

          <ul className="list-unstyled">
            <li>
              <strong>Rating:</strong> {rating} / 5
            </li>
            <li>
              <strong>Brand:</strong> {brand}
            </li>
            <li>
              <strong>SKU:</strong> {sku}
            </li>
            <li>
              <strong>Stock:</strong> {stock} units
            </li>
            <li>
              <strong>Minimum Order:</strong> {minimumOrderQuantity}
            </li>
            <li>
              <strong>Warranty:</strong> {warrantyInformation}
            </li>
            <li>
              <strong>Shipping:</strong> {shippingInformation}
            </li>
            <li>
              <strong>Availability:</strong> {availabilityStatus}
            </li>
            <li>
              <strong>Return Policy:</strong> {returnPolicy}
            </li>
            <li>
              <strong>Weight:</strong> {weight}g
            </li>
            <li>
              <strong>Dimensions:</strong> {dimensions.width} ×{" "}
              {dimensions.height} × {dimensions.depth} cm
            </li>
            <li>
              <strong>Barcode:</strong> {meta.barcode}
            </li>
            <li>
              <strong>QR Code:</strong>
              <br />
              <img src={meta.qrCode} alt="QR Code" width="100" />
            </li>
          </ul>

          <button className="btn btn-primary mt-3">
            <i className="bi bi-cart-plus me-2"></i>Add to Cart
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-5">
        <h4 className="mb-3">Customer Reviews</h4>
        {reviews.map((review, index) => (
          <div key={index} className="border-bottom py-3">
            <div className="d-flex justify-content-between">
              <strong>{review.reviewerName}</strong>
              <span className="text-warning">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </span>
            </div>
            <p className="mb-1">{review.comment}</p>
            <small className="text-muted">
              {new Date(review.date).toLocaleDateString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDetails;
