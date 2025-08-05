import React, { useState } from "react";

const TripBookingModal = ({ trip, onClose }) => {
  const [bookingData, setBookingData] = useState({
    date: "",
    seats: 1,
    phone: "",
  });
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingSubmitting(true);

    try {
      const loggedInUserId = localStorage.getItem("user_id");
      if (!loggedInUserId) {
        alert("Please log in to make a booking.");
        setBookingSubmitting(false);
        return;
      }

      const transactionId = `TX${Date.now()}`;
      const paidAt = new Date().toISOString();

      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${yourToken}` if needed
        },
        body: JSON.stringify({
          userId: loggedInUserId,
          tripId: trip._id,
          seatsBooked: parseInt(bookingData.seats),
          totalPrice: parseInt(bookingData.seats) * trip.price,
          paymentInfo: {
            paymentMethod: "Cash",
            paymentStatus: "Paid",
            transactionId,
            paidAt,
          },
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setBookingSuccess(true);
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (err) {
      console.error("Booking error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setBookingSubmitting(false);
    }
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
      background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
    }}>
      <div style={{
        background: "#2d2114", borderRadius: 16, padding: 32, minWidth: 320, maxWidth: 380, position: "relative", boxShadow: "0 8px 32px #000a"
      }}>
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 12, right: 16, background: "#ff9800", color: "#fff", border: "none",
            borderRadius: "50%", width: 32, height: 32, fontSize: 20, fontWeight: 700, cursor: "pointer"
          }}
          aria-label="Close"
        >&times;</button>
        <h2 style={{ color: "#ff9800", fontWeight: 700, fontSize: 22, marginBottom: 18 }}>Book This Trip</h2>
        {bookingSuccess ? (
          <div style={{ color: "#4caf50", fontWeight: 600, textAlign: "center", fontSize: 18, margin: "32px 0" }}>
            Booking Successful! 🎉
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ color: "#b3a18c", fontWeight: 500 }}>Date:</label>
              <input
                type="date"
                required
                value={bookingData.date}
                onChange={e => setBookingData({ ...bookingData, date: e.target.value })}
                style={{
                  width: "100%", padding: 8, borderRadius: 6, border: "1px solid #3a2c1a", background: "#23190f", color: "#fff", marginTop: 4
                }}
              />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ color: "#b3a18c", fontWeight: 500 }}>Number of Seats:</label>
              <input
                type="number"
                min={1}
                max={20}
                required
                value={bookingData.seats}
                onChange={e => setBookingData({ ...bookingData, seats: e.target.value })}
                style={{
                  width: "100%", padding: 8, borderRadius: 6, border: "1px solid #3a2c1a", background: "#23190f", color: "#fff", marginTop: 4
                }}
              />
            </div>
            <button
              type="submit"
              disabled={bookingSubmitting}
              style={{
                background: "#ff9800", color: "#fff", border: "none", borderRadius: 8, padding: "10px 0", width: "100%", fontWeight: 600, fontSize: 16, cursor: "pointer"
              }}
            >
              {bookingSubmitting ? "Booking..." : "Book Now"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default TripBookingModal;
