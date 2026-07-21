import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyReservations } from "../features/reservations/reservationSlice";

import ReservationCard from "../components/ReservationCard";
import ReservationForm from "./ReservationForm";
import API from "../api/axios";
function Reservations() {
  const dispatch = useDispatch();

  const { reservations, loading } = useSelector((state) => state.reservations);

  useEffect(() => {
    dispatch(getMyReservations());
  }, [dispatch]);
  const handleCancelReservation = async (id) => {
    try {
      await API.put(`/api/reservations/${id}/cancel`);

      dispatch(getMyReservations());
    } catch (error) {
      alert(error.response?.data?.message || "Failed to cancel reservation");
    }
  };
  return (
    <div className="container py-5">
      <div className="row">
        {/* Reservation Form */}
        <div className="col-lg-6">
          <ReservationForm />
        </div>

        {/* Reservation List */}
        <div className="col-lg-6">
          <div className="card shadow border-0 rounded-4">
            <div className="card-header bg-primary text-white">
              <h4  className="text-white text-center ">
                <i className="bi bi-calendar-check me-2"></i>
                My Reservations
              </h4>
            </div>

            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : reservations.length === 0 ? (
                <div className="alert alert-info mb-0">
                  No reservations found.
                </div>
              ) : (
                <div className="row">
                  {reservations.map((reservation) => (
                    <div className="col-md-6 mb-4" key={reservation._id}>
                      <ReservationCard reservation={reservation} onCancel={handleCancelReservation}/>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card-footer text-center text-muted">
              Total Reservations: {reservations.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reservations;
