import { useSelector } from "react-redux";
import CartCard from "../components/card/cart-card";
import useAuthContext from "../hooks/useAuthContext";
import { PRODUCTLIST } from "../mock/products";
import { useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";
const CartPage = () => {
  const { user } = useAuthContext();
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemove = (item) => {
    dispatch(removeFromCart(item));
  };
  return (
    <div className="container my-5">
      <div className="row g-4">
        {/* Cart Items Section */}
        <div className="col-md-8">
          <h4 className="mb-4">Shopping Cart</h4>
          <h6 className="mb-3">
            Hi <span className="text-primary">{user?.username || "Guest"}</span>
            , you have {cartItems.length} items in your cart
          </h6>
          {cartItems.map((item, index) => (
            <CartCard
              key={index}
              product={item}
              quantity={item.quantity}
              onAdd={() => {}}
              onRemove={handleRemove}
              onFavorite={() => {}}
              OnDelete={handleRemove}
            />
          ))}
        </div>

        {/* Order Summary Section */}
        <div className="col-md-4">
          <div className="border rounded p-4 bg-light shadow-sm">
            <h5 className="mb-3">Order Summary</h5>

            <ul className="list-unstyled">
              <li className="d-flex justify-content-between mb-2">
                <span>Items Total</span>
                <span>₹--.--</span>
              </li>
              <li className="d-flex justify-content-between mb-2">
                <span>Shop Discount</span>
                <span>- ₹--.--</span>
              </li>
              <li className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>₹--.--</span>
              </li>
              <li className="d-flex justify-content-between mb-2">
                <span>Shipping Fee</span>
                <span>₹--.--</span>
              </li>
              <hr />
              <li className="d-flex justify-content-between fw-bold mb-3">
                <span>Total</span>
                <span>₹--.--</span>
              </li>
            </ul>

            <button className="btn btn-primary w-100">
              <i className="bi bi-credit-card me-2"></i> Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
