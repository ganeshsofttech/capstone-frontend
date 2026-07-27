import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../features/cart/cartSlice";

import { placeOrder } from "../features/orders/orderSlice";

function Cart() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.items);

  const handlePlaceOrder = async () => {
    try {
      const orderData = {
        items: cart.map((item) => ({
          menuId: item.menuId,
          quantity: item.quantity,
        })),
      };

      await dispatch(placeOrder(orderData)).unwrap();

      Swal.fire({
        icon: "success",
        title: "Order",
        text: "Order placed successfully!",
        confirmButtonColor: "#198754",
      });

      dispatch(clearCart());
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Order",
        text: error.response?.data?.message || "Failed to place order",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="container py-4">
      <h3 className="mb-4 text-center">🛒 Items Cart</h3>

      {cart.length === 0 ? (
        <div className="alert alert-info">Your cart is empty.</div>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.menuId} className="card mb-3 shadow-sm">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <h5>{item.name}</h5>

                  <small>₹{item.price} each</small>
                </div>

                <div className="d-flex align-items-center">
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => dispatch(decreaseQuantity(item.menuId))}
                  >
                    -
                  </button>

                  <span className="mx-3 fw-bold">{item.quantity}</span>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => dispatch(increaseQuantity(item.menuId))}
                  >
                    +
                  </button>

                  <button
                    className="btn btn-danger btn-sm ms-3"
                    onClick={() => dispatch(removeFromCart(item.menuId))}
                  >
                    Remove
                  </button>
                </div>

                <div>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              </div>
            </div>
          ))}

          <div className="card shadow">
            <div className="card-body">
              <h3 className="text-success">Total: ₹{totalAmount}</h3>

              <button
                className="btn btn-success me-2 mt-3"
                style={{ width: "auto" }}
                onClick={handlePlaceOrder}
              >
                Place Order
              </button>

              <button
                className="btn btn-outline-danger mt-3"
                style={{ width: "auto" }}
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
