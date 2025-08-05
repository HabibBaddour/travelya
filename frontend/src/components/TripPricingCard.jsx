import React from "react";

const TripPricingCard = ({ trip, onBook }) => (
  <div style={{ background: '#2d2114', borderRadius: 12, padding: 24, border: '1px solid #3a2c1a', maxWidth: 300 }}>
    <div style={{ color: '#b3a18c', fontSize: 14, marginBottom: 4 }}>Standard</div>
    <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>
      ${trip.price.toFixed(2)} <span style={{ fontSize: 15, fontWeight: 400 }}>per person</span>
    </div>
    <button
      onClick={onBook}
      style={{
        background: '#4a3722',
        color: '#fff',
        border: 'none',
        borderRadius: 8,
        padding: '10px 0',
        width: '100%',
        fontWeight: 600,
        marginBottom: 16,
        cursor: 'pointer',
      }}
    >
      Book Now!
    </button>
    <ul style={{ color: '#e0d6c3', fontSize: 15, listStyle: 'none', padding: 0, margin: 0 }}>
      <li style={{ marginBottom: 6 }}>Guided tour</li>
      <li style={{ marginBottom: 6 }}>Entrance fees</li>
      <li>Lunch</li>
    </ul>
  </div>
);

export default TripPricingCard;
