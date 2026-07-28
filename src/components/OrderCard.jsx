function OrderCard({ order, onCancelOrder }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-success";
      case "Pending":
        return "bg-warning text-dark";
      case "Preparing":
        return "bg-info";
      case "Cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="card shadow-sm border-0 h-100 border-0">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h6 className="mb-0">
          <i className="bi bi-receipt me-2"></i>
          Order #{order._id.slice(-6)}
        </h6>

        <span className={`badge ${getStatusBadge(order.status)}`}>
          {order.status}
        </span>
      </div>

      <div className="card-body">
        <div className="mb-3">
          <strong>Total Amount:</strong>
          <span className="ms-2 text-success fw-bold">
            ₹{order.totalAmount}
          </span>
        </div>

        <div className="mb-3">
          <strong>Items Ordered</strong>

          <ul className="list-group list-group-flush mt-2">
            {order.items?.map((item, index) => (
              <li
                key={index}
                className="list-group-item px-0 d-flex justify-content-between"
              >
                <span>{item.menuId?.name || "Menu Item"}</span>

                <span className="badge bg-secondary">Qty: {item.quantity}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-muted small">
          <i className="bi bi-calendar-event me-1"></i>
          {new Date(order.createdAt).toLocaleString()}
        </div>
      </div>

      {order.status !== "Cancelled" && order.status !== "Delivered" && order.status !== "Ready"&& (
        <div className="card-footer bg-white border-0">
          <button
            className="btn btn-outline-danger w-100"
            onClick={() => onCancelOrder(order._id)}
          >
            <i className="bi bi-x-circle me-2"></i>
            Cancel Order
          </button>
        </div>
      )}
    </div>
  );
}

export default OrderCard;
