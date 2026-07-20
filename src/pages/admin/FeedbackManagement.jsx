import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function FeedbackManagement() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState({});
  const fetchFeedbacks = async () => {
    try {
      const { data } = await API.get("/api/feedback");
      setFeedbacks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this feedback?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/api/feedback/${id}`);

      setFeedbacks((prev) => prev.filter((feedback) => feedback._id !== id));

      alert("Feedback deleted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete feedback");
    }
  };
  const handleCommentSave = async (id) => {
    try {
      const { data } = await API.put(`/api/feedback/${id}/comment`, {
        adminComment: comments[id],
      });

      setFeedbacks((prev) =>
        prev.map((feedback) =>
          feedback._id === id
            ? { ...feedback, adminComment: data.feedback.adminComment }
            : feedback,
        ),
      );

      alert("Comment saved successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save comment");
    }
  };
  const renderStars = (rating) => {
    return "⭐".repeat(rating);
  };

  return (
    <div className="container py-4">
      <div className="card shadow border-0">
        <div className="card-header bg-success text-white">
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="mb-0">Feedback Management</h3>

            <span className="badge bg-light text-dark fs-6">
              Total Feedbacks: {feedbacks.length}
            </span>
          </div>
        </div>

        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : feedbacks.length === 0 ? (
            <div className="alert alert-info">No feedback found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Feedback ID</th>
                    <th>Rating</th>
                    <th>Review</th>
                    <th>Admin Comment</th>
                    <th>Created On</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {feedbacks.map((feedback) => (
                    <tr key={feedback._id}>
                      <td>
                        <small className="fw-bold">
                          #{feedback._id.slice(-8)}
                        </small>
                      </td>

                      <td>
                        <span className="text-warning fw-semibold">
                          {renderStars(feedback.rating)}
                        </span>
                        <br />
                        <small>{feedback.rating}/5</small>
                      </td>

                      <td>
                        <div
                          style={{
                            maxWidth: "350px",
                            whiteSpace: "normal",
                          }}
                        >
                          {feedback.review}
                        </div>
                      </td>
                      <td style={{ minWidth: "250px" }}>
                        {feedback.adminComment ? (
                          <div className="alert alert-success p-2 mb-2">
                            {feedback.adminComment}
                          </div>
                        ) : (
                          <>
                            <textarea
                              className="form-control mb-2"
                              rows="2"
                              placeholder="Add admin comment..."
                              value={comments[feedback._id] || ""}
                              onChange={(e) =>
                                setComments({
                                  ...comments,
                                  [feedback._id]: e.target.value,
                                })
                              }
                            />

                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => handleCommentSave(feedback._id)}
                              disabled={!comments[feedback._id]?.trim()}
                            >
                              Save Comment
                            </button>
                          </>
                        )}
                      </td>
                      <td>{new Date(feedback.createdAt).toLocaleString()}</td>

                      <td>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(feedback._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card-footer text-center text-muted">
          Admin Feedback Management Panel
        </div>
      </div>
    </div>
  );
}
