import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { createReservation } from "../features/reservations/reservationSlice";

function ReservationForm() {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    // tableNumber: "",
    guests: 1,
  });
  // const { error, success, loading } = useSelector((state) => state.reservation);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const handleChange = (e) => {
    setError("");

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error, success]);
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.date) return setError("Please select a reservation date.");

    if (!formData.time) return setError("Please select a reservation time.");

    // if (!formData.tableNumber) return setError("Please enter a table number.");

    // if (Number(formData.tableNumber) < 1)
    //   return setError("Table number must be greater than 0.");

    if (Number(formData.guests) < 1)
      return setError("Guests must be at least 1.");

    try {
      setLoading(true);

      const result = await dispatch(
        createReservation({
          ...formData,
          // tableNumber: Number(formData.tableNumber),
          guests: Number(formData.guests),
        }),
      ).unwrap();

      // setSuccess("Reservation booked successfully!");
      setSuccess(
        `Reservation booked successfully! Your table number is ${result.reservation.tableNumber}`,
      );
      setFormData({
        date: "",
        time: "",
        tableNumber: "",
        guests: 1,
      });
    } catch (err) {
      setError(err?.error || err?.message || "Failed to book reservation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-12 col-md-8">
          <div className="card shadow border-0 rounded-4">
            <div className="card-header bg-success text-white text-center py-3">
              <h4 className="mb-0">Table Reservation</h4>
            </div>

            <div className="card-body p-4">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Reservation Date</label>

                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Reservation Time</label>

                  <input
                    type="time"
                    className="form-control"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">
                  {/* <div className="col-md-6 mb-3">
                    <label className="form-label">Table Number</label>

                    <input
                      type="number"
                      className="form-control"
                      name="tableNumber"
                      min="1"
                      max="50"
                      value={formData.tableNumber}
                      onChange={handleChange}
                      placeholder="Enter Table No."
                      required
                    />
                  </div> */}

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Number of Guests</label>

                    <input
                      type="number"
                      className="form-control"
                      name="guests"
                      min="1"
                      max="20"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-success w-100 py-2 fw-bold"
                >
                  {loading ? "Booking Reservation..." : "Confirm Reservation"}
                </button>
              </form>
            </div>

            <div className="card-footer text-center text-muted">
              Reserve your table in advance for a better dining experience.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReservationForm;
