import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventById, createBooking } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch event details
  useEffect(() => {
    getEventById(id)
      .then((res) => setEvent(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  // Handle booking
  const handleBooking = async () => {
    if (!user) {
      alert("⚠️ Please login first!");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const bookingData = {
        eventId: event.id,
        title: event.title,
        price: event.price,
        eventDate: event.date,
        bookingDate: new Date().toISOString(),
        userId: user.id,
        userName: user.name,
        paid: true, // just simulated payment
      };

      await createBooking(bookingData);
      alert("✅ Booking Successful!");
      navigate("/bookings"); // optional: redirect to bookings page
    } catch (error) {
      console.log(error);
      alert("❌ Booking Failed");
    } finally {
      setLoading(false);
    }
  };

  if (!event) return <h2 className="p-6">Loading event...</h2>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-64 object-cover rounded-lg"
      />
      <h1 className="text-3xl font-bold mt-4">{event.title}</h1>
      <p className="mt-2">{event.location}</p>
      <p>Event Date: {event.date}</p>
      <p className="text-xl font-semibold mt-2">Price: ₹{event.price}</p>

      <button
        onClick={handleBooking} // ✅ important: attach handleBooking here
        disabled={loading}
        className="mt-4 bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
      >
        {loading ? "Booking..." : "Book Now"}
      </button>
    </div>
  );
}