function FeedbackCard({ feedback }) {
  return (
    <div className="card">
      <h4>
        Rating:
        {feedback.rating}/5
      </h4>

      <p>{feedback.review}</p>
    </div>
  );
}

export default FeedbackCard;
