function ReservationCard({ reservation, onCancel }) {
  const isCancelled = reservation.status === "Cancelled";

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-header bg-success text-white">
        <h5 className="mb-0">
          <i className="bi bi-calendar-check me-2"></i>
          Table #{reservation.tableNumber}
        </h5>
      </div>

      <div className="card-body">
        <p className="mb-2">
          <strong>📅 Date:</strong> {reservation.date}
        </p>

        <p className="mb-2">
          <strong>🕒 Time:</strong> {reservation.time}
        </p>

        <p className="mb-2">
          <strong>👥 Guests:</strong> {reservation.guests}
        </p>

        {/* <p className="mb-3">
          <strong>Status:</strong>{" "}
          <span className={`badge ${isCancelled ? "bg-danger" : "bg-success"}`}>
            {reservation.status || "Active"}
          </span>
        </p> */}
        <p>
          <strong>Reservation Status:</strong>{" "}
          <span
            className={`badge ${
              reservation.reservationStatus === "Pending"
                ? "bg-warning"
                : reservation.reservationStatus === "Confirmed"
                  ? "bg-success"
                  : reservation.reservationStatus === "Cancelled"
                    ? "bg-danger"
                    : "bg-primary"
            }`}
          >
            {reservation.reservationStatus}
          </span>
        </p>
      </div>

      <div className="card-footer bg-white border-0">
        {!isCancelled ? (
          <button
            className="btn btn-outline-danger w-100"
            onClick={() => onCancel(reservation._id)}
          >
            Cancel Reservation
          </button>
        ) : (
          <button className="btn btn-secondary w-100" disabled>
            Reservation Cancelled
          </button>
        )}
      </div>
    </div>
  );
}

export default ReservationCard;
