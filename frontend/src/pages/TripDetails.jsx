import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import TripInfoCard from "../components/TripInfoCard";
import TripPricingCard from "../components/TripPricingCard";
import TripReviews from "../components/TripReviews";
import TripBookingModal from "../components/TripBookingModal"; // if created

const TripDetails = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/trips/${id}`);
        setTrip(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!trip) return <div>Trip not found</div>;

  return (
    <div style={{ padding: 32, background: '#23190f', color: '#fff', minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <TripInfoCard trip={trip} />
        <TripPricingCard trip={trip} onBook={() => setShowBooking(true)} />
        <TripReviews tripId={trip._id} />
      </div>
      {showBooking && (
        <TripBookingModal
          trip={trip}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
};

export default TripDetails;
