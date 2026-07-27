import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get("/api/orders");
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const { data } = await API.patch(`/api/orders/${orderId}/status`, {
        status,
      });
      fetchOrders();
      setOrders((prev) =>
        prev.map((order) => (order._id === orderId ? data : order)),
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return "bg-warning text-dark";
      case "Preparing":
        return "bg-info";
      case "Ready":
        return "bg-primary";
      case "Delivered":
        return "bg-success";
      case "Cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="container py-4">
      <div className="card shadow border-0">
        <div className="card-header bg-dark text-white">
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="mb-0">Order Management</h3>

            <span className="badge bg-light text-dark fs-6">
              Total Orders: {orders.length}
            </span>
          </div>
        </div>

        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : orders.length === 0 ? (
            <div className="alert alert-info">No orders found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Items</th>
                    <th>Status</th>
                    <th>Update</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td>
                        <small className="fw-bold">
                          #{order._id.slice(-8)}
                        </small>
                      </td>

                      <td>
                        <div>
                          <strong>{order.userId?.name || "N/A"}</strong>

                          <br />

                          <small className="text-muted">
                            {order.userId?.email}
                          </small>
                        </div>
                      </td>

                      <td>
                        <span className="fw-bold text-success">
                          ₹{order.totalAmount}
                        </span>
                      </td>

                      <td>
                        <span className="badge bg-secondary">
                          {order.items?.length || 0}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`badge ${getStatusBadge(order.status)}`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td>
                        <select
                          className="form-select form-select-sm"
                          value={order.status}
                          disabled={
                            order.status === "Delivered" ||
                            order.status === "Cancelled"
                          }
                          onChange={(e) =>
                            updateStatus(order._id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Ready">Ready</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card-footer text-center text-muted">
          Admin Order Management Panel
        </div>
      </div>
    </div>
  );
}
