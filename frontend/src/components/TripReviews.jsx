import React, { useState, useEffect } from "react";
import axios from "axios";

const TripReviews = ({ tripId }) => {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 0, comment: "" });
  const [submitting, setSubmitting] = useState(false);

  // Fetch existing reviews
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/reviews/trip/${tripId}`);
        setReviews(res.data.reviews || []);
      } catch (err) {
        console.error("Failed to load reviews:", err);
      }
    };
    fetchReviews();
  }, [tripId]);

  // Submit new review
  const handleSubmit = async () => {
    if (!newReview.rating || !newReview.comment.trim()) {
      alert("Please provide rating and comment.");
      return;
    }

    const userId = localStorage.getItem("user_id");
    if (!userId) {
      alert("You must be logged in to leave a review.");
      return;
    }

    try {
      setSubmitting(true);
      await axios.post("http://localhost:5000/api/reviews", {
        tripId,
        userId,
        rating: newReview.rating,
        comment: newReview.comment,
      });

      // Clear input
      setNewReview({ rating: 0, comment: "" });

      // Refresh reviews
      const updated = await axios.get(`http://localhost:5000/api/reviews/trip/${tripId}`);
      setReviews(updated.data.reviews || []);
    } catch (err) {
      console.error("Error submitting review:", err.response?.data || err.message);
      alert("Failed to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

 return (
  <div style={{ marginTop: 40 }}>
    <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Reviews</h2>

    {/* Existing Reviews */}
    {reviews.length > 0 ? (
      reviews.map((review) => (
        <div
          key={review._id}
          style={{
            background: "#2d2114",
            padding: 16,
            borderRadius: 8,
            marginBottom: 16,
            position: "relative",
          }}
        >
          {/* Stars */}
          <div style={{ color: "#ff9800", fontSize: 20, marginBottom: 8 }}>
            {"⭐".repeat(review.rating)}
          </div>

          {/* Comment and Meta */}
          <div style={{ color: "#e0d6c3", fontSize: 16 }}>
            {review.comment}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 12,
              fontSize: 14,
              color: "#b3a18c",
            }}
          >
            <span>{review.userId?.name || "Anonymous"}</span>
            <span>{new Date(review.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      ))
    ) : (
      <p style={{ color: "#b3a18c" }}>No reviews yet.</p>
    )}

    {/* Add Review */}
    <h3 style={{ marginTop: 24, marginBottom: 8, color: "#e0d6c3" }}>Leave a Review</h3>

    {/* Star Rating */}
    <div style={{ marginBottom: 8 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => setNewReview({ ...newReview, rating: star })}
          style={{
            background: "none",
            border: "none",
            color: star <= newReview.rating ? "#ff9800" : "#888",
            fontSize: 28,
            cursor: "pointer",
            transition: "color 0.2s",
          }}
        >
          ⭐
        </button>
      ))}
    </div>

    {/* Comment Box */}
    <textarea
      value={newReview.comment}
      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
      placeholder="Write your review..."
      style={{
        width: "100%",
        height: 100,
        background: "#3a2c1a",
        border: "1px solid #5a4732",
        color: "#fff",
        borderRadius: 10,
        marginTop: 8,
        marginBottom: 16,
        padding: 10,
        fontSize: 16,
        resize: "vertical",
      }}
    />

    {/* Submit Button */}
    <button
      onClick={handleSubmit}
      disabled={submitting}
      style={{
        background: "#ff9800",
        color: "#fff",
        padding: "12px 28px",
        borderRadius: 8,
        border: "none",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: 16,
      }}
    >
      {submitting ? "Submitting..." : "Submit Review"}
    </button>
  </div>
);

};

export default TripReviews;
