import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function ReservationManagement() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const { data } = await API.get("/api/reservations");

      setReservations(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  return (
    <div className="container py-4">
      <div className="card shadow border-0">
        <div className="card-header bg-primary text-white">
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="mb-0">Reservation Management</h3>

            <span className="badge bg-light text-dark fs-6">
              Total Reservations: {reservations.length}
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
          ) : reservations.length === 0 ? (
            <div className="alert alert-info">No reservations found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Reservation ID</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Table No.</th>
                    <th>Guests</th>
                  </tr>
                </thead>

                <tbody>
                  {reservations.map((reservation) => (
                    <tr key={reservation._id}>
                      <td>
                        <small className="fw-bold">
                          #{reservation._id.slice(-8)}
                        </small>
                      </td>

                      <td>{new Date(reservation.date).toLocaleDateString()}</td>

                      <td>{reservation.time}</td>

                      <td>
                        <span className="badge bg-primary">
                          Table {reservation.tableNumber}
                        </span>
                      </td>

                      <td>
                        <span className="badge bg-success">
                          {reservation.guests} Guest
                          {reservation.guests > 1 ? "s" : ""}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card-footer text-center text-muted">
          Admin Reservation Management Panel
        </div>
      </div>
    </div>
  );
}
