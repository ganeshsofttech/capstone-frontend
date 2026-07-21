import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getMyOrders } from "../features/orders/orderSlice";
import OrderCard from "../components/OrderCard";
import API from "../api/axios";

function Orders() {
  const dispatch = useDispatch();

  const { orders, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(getMyOrders());
  }, [dispatch]);

  const handleCancelOrder = async (orderId) => {
    try {
      await API.put(`/api/orders/${orderId}/cancel`);

      dispatch(getMyOrders());
    } catch (err) {
      alert(err.response?.data?.error || "Failed to cancel order");
    }
  };

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h3 className="mb-4 text-center">My Orders</h3>
        <p className="text-muted">View, track and manage your orders</p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : orders?.length === 0 ? (
        <div className="alert alert-info text-center">No orders found.</div>
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="mb-0">
              Total Orders:{" "}
              <span className="badge bg-primary">{orders.length}</span>
            </h5>
          </div>

          <div className="row">
            {orders.map((order) => (
              <div key={order._id} className="col-lg-4 col-md-6 mb-4">
                <OrderCard order={order} onCancelOrder={handleCancelOrder} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Orders;
