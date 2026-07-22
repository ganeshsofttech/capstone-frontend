import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import API from "../api/axios";

import {
  getFeedback,
  createFeedback,
  deleteFeedback,
} from "../features/feedback/feedbackSlice";

function Feedback() {
  const dispatch = useDispatch();

  const { feedbacks } = useSelector((state) => state.feedback);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    rating: 5,
    review: "",
  });

  useEffect(() => {
    dispatch(getFeedback());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/api/feedback/${editingId}`, formData);

        dispatch(getFeedback());
      } else {
        await dispatch(createFeedback(formData)).unwrap();
      }

      setFormData({
        rating: 5,
        review: "",
      });

      setEditingId(null);
    } catch (error) {
      alert("Failed to save feedback");
    }
  };

  const handleEdit = (feedback) => {
    setEditingId(feedback._id);

    setFormData({
      rating: feedback.rating,
      review: feedback.review,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this feedback?")) {
      dispatch(deleteFeedback(id));
      dispatch(getFeedback());
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Form Card */}
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">
                {editingId ? "Edit Feedback" : "Share Your Feedback"}
              </h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Rating</label>

                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5)</option>
                    <option value="4">⭐⭐⭐⭐ (4)</option>
                    <option value="3">⭐⭐⭐ (3)</option>
                    <option value="2">⭐⭐ (2)</option>
                    <option value="1">⭐ (1)</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Review</label>

                  <textarea
                    name="review"
                    value={formData.review}
                    onChange={handleChange}
                    className="form-control"
                    rows="4"
                    placeholder="Write your feedback here..."
                    required
                  />
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary" style={{ width: "auto" }}> 
                    {editingId ? "Update Feedback" : "Submit Feedback"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-secondary" style={{ width: "auto" }}
                      onClick={() => {
                        setEditingId(null);
                        setFormData({
                          rating: 5,
                          review: "",
                        });
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Feedback List */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-success text-white">
              <h4 className="mb-0">Customer Feedback</h4>
            </div>

            <div className="card-body">
              {feedbacks.length === 0 ? (
                <div className="alert alert-info mb-0">
                  No feedback submitted yet.
                </div>
              ) : (
                feedbacks.map((feedback) => (
                  <div key={feedback._id} className="card border mb-3">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h5 className="mb-0 text-warning">
                          {"⭐".repeat(feedback.rating)}
                        </h5>

                        <small className="text-muted">
                          {new Date(feedback.createdAt).toLocaleDateString()}
                        </small>
                      </div>

                      <p className="mb-3">{feedback.review}</p>
                      {feedback.adminComment && (
                        <div className="border-start border-success border-4 bg-light p-3 rounded">
                          <h6 className="text-success mb-1">
                            <i className="bi bi-chat-left-text"></i> Admin
                            Response
                          </h6>
                          <p className="mb-0">{feedback.adminComment}</p>
                        </div>
                      )}
                      <div className="mt-3">
                        <button
                          className="btn btn-outline-warning btn-sm me-2" style={{ width: "auto" }}
                          onClick={() => handleEdit(feedback)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-outline-danger btn-sm" style={{ width: "auto" }}
                          onClick={() => handleDelete(feedback._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="card-footer text-muted text-center">
              Total Feedbacks: {feedbacks.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feedback;
