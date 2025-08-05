import React from "react";

const TripInfoCard = ({ trip }) => {
  return (
    <>
      <div style={{ color: '#ff9800', fontSize: 16, marginBottom: 8 }}>Trip ID: {trip._id}</div>
      <div style={{ color: '#b3a18c', fontSize: 14, marginBottom: 8 }}>
        {trip.category} / {trip.governorate} Tour
      </div>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>{trip.title}</h1>

      <div style={{ display: 'flex', gap: 12, marginBottom: 40 }}>
        {trip.images && trip.images.length > 0 ? (
          trip.images.map((img, idx) => (
            <img
              key={idx}
              src={`http://localhost:5000${img}`}
              alt={`${trip.title} image ${idx + 1}`}
              style={{ width: '33%', borderRadius: 12, objectFit: 'cover', height: 160 }}
            />
          ))
        ) : (
          <div style={{ color: '#b3a18c' }}>No images available</div>
        )}
      </div>

      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>About this tour</h2>
      <div style={{ color: '#e0d6c3', fontSize: 15, marginBottom: 24 }}>{trip.description}</div>

      <div style={{ marginBottom: 32 }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Tour Information</h3>
        <ul style={{ color: '#e0d6c3', fontSize: 15, listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: 8 }}>
            <span style={{ marginRight: 8, color: '#b3a18c' }}>📂</span>
            <strong>Category:</strong> {trip.category}
          </li>
          {trip.climate && (
            <li style={{ marginBottom: 8 }}>
              <span style={{ marginRight: 8, color: '#b3a18c' }}>🌤️</span>
              <strong>Climate:</strong> {trip.climate}
            </li>
          )}
          <li style={{ marginBottom: 8 }}>
            <span style={{ marginRight: 8, color: '#b3a18c' }}>🗺️</span>
            <strong>Governorate:</strong> {trip.governorate}
          </li>
        </ul>
      </div>
    </>
  );
};

export default TripInfoCard;
