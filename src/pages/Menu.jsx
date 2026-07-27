import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Cart from "../pages/Cart";
import { getMenus } from "../features/menu/menuSlice";
import MenuCard from "../components/MenuCard";
import { placeOrder } from "../features/orders/orderSlice";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Menu() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { menus, loading } = useSelector((state) => state.menu);
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    dispatch(getMenus());
  }, [dispatch]);

  const handleAddToCart1 = (item) => {
    const existingItem = cart.find((cartItem) => cartItem.menuId === item._id);
    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.menuId === item._id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
              }
            : cartItem,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          menuId: item._id,
          name: item.name,
          price: item.price,
          quantity: 1,
        },
      ]);
    }
  };
  const handleAddToCart = (item) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
    dispatch(addToCart(item));
  };
  const handlePlaceOrder = async () => {
    try {
      const orderData = {
        items: cart.map((item) => ({
          menuId: item.menuId,
          quantity: item.quantity,
        })),
      };
      await dispatch(placeOrder(orderData)).unwrap();
      // alert("Order placed successfully!");
      Swal.fire({
        icon: "success",
        title: "Order",
        text: "Order placed successfully!",
        confirmButtonColor: "#198754",
      });
      setCart([]);
    } catch (error) {
      console.error(error);
      // alert("Failed to place order");
      Swal.fire({
        icon: "error",
        title: "Order",
        text: error.response?.data?.message || "Failed to place order",
        confirmButtonColor: "#dc3545",
      });
    }
  };
  const handleRemoveFromCart = (menuId) => {
    setCart((prev) => prev.filter((item) => item.menuId !== menuId));
  };
  const handleDecreaseQuantity = (menuId) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.menuId === menuId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };
  const handleIncreaseQuantity = (menuId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.menuId === menuId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };
  const handleClearCart = () => {
    setCart([]);
  };
  return (
    <div className="container py-4">
      <h3 className="mb-4 text-center">Restaurant Menu</h3> {/* Cart Section */}
      {/* <div className="card mb-4">
        <div className="card-header">Cart ({cart.length})</div> 
        <div className="card-body">
          {cart.length === 0 ? (
            <p>No items selected.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.menuId}
                  className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2"
                >
                  <div>
                    <strong>{item.name}</strong>
                    <br />
                    <small>
                      Qty: {item.quantity} × ₹{item.price}
                    </small>
                  </div>

                  <div>
                    <span className="fw-bold me-3">
                      ₹{item.price * item.quantity}
                    </span>

                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleDecreaseQuantity(item.menuId)}
                    >
                      -
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleRemoveFromCart(item.menuId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
               
              <hr /> 
              <h5>
                Total: ₹
                {cart.reduce(
                  (total, item) => total + item.price * item.quantity,
                  0,
                )}
              </h5>
               
              <button className="btn btn-success" onClick={handlePlaceOrder}>
                Place Order
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={handleClearCart}
              >
                Clear Cart
              </button>
            </>
          )}
        </div>
      </div> */}
      {/* Cart Section */}
      {/* <Cart
        cart={cart}
        onIncreaseQuantity={handleIncreaseQuantity}
        onDecreaseQuantity={handleDecreaseQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onPlaceOrder={handlePlaceOrder}
        onClearCart={handleClearCart}
      /> */}
      {/* <div className="card shadow-lg border-0 mb-5">
        <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
          <h4 className="mb-0">🛒 Items Cart</h4>

          <span className="badge bg-light text-dark">
            {cart.length} Item{cart.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="card-body p-2">
          {cart.length === 0 ? (
            <div className="text-center py-4">
              <h5 className="text-muted">Your cart is empty</h5>
              <p className="text-secondary mb-0">
                Add items from the menu to place an order.
              </p>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.menuId}
                  className="d-flex justify-content-between align-items-center border rounded p-3 mb-3"
                >
                  <div>
                    <h6 className="mb-1">{item.name}</h6>

                    <small className="text-muted">
                      ₹{item.price} × {item.quantity}
                    </small>
                  </div>

                  <div className="d-flex align-items-center">
                    <span className="fw-bold text-success me-3">
                      ₹{item.price * item.quantity}
                    </span>

                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() => handleDecreaseQuantity(item.menuId)}
                    >
                      −
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleRemoveFromCart(item.menuId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <hr />

              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="mb-0">Total Amount</h4>

                <h3 className="text-success mb-0">
                  ₹
                  {cart.reduce(
                    (total, item) => total + item.price * item.quantity,
                    0,
                  )}
                </h3>
              </div>

              <div className="d-flex gap-2">
                <button
                  className="btn btn-success flex-fill"
                  onClick={handlePlaceOrder}
                >
                  ✅ Place Order
                </button>

                <button
                  className="btn btn-outline-danger"
                  onClick={handleClearCart}
                >
                  🗑 Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      </div> */}
       {/* Menu Grid */}
      <div className="d-flex justify-content-center mb-4 gap-2">
        <button
          className={`btn ${filter === "All" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => setFilter("All")}
        >
          All
        </button>

        <button
          className={`btn ${filter === "Veg" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => setFilter("Veg")}
        >
          🟢 Veg
        </button>

        <button
          className={`btn ${filter === "NonVeg" ? "btn-danger" : "btn-outline-danger"}`}
          onClick={() => setFilter("NonVeg")}
        >
          🔴 Non Veg
        </button>
      </div>
      {loading ? (
        <h4>Loading Menu...</h4>
      ) : (
        <div className="row">
          {menus
            .filter((item) => {
              if (filter === "All") return true;
              return item.category === filter;
            })
            .map((item) => (
              <div key={item._id} className="col-md-4 mb-4">
                <MenuCard item={item} onOrder={handleAddToCart} />
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
