import { useEffect, useState } from "react";
import { getBookings, deleteBooking } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Bookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await getBookings();
      // filter only current user's bookings
      const userBookings = res.data.filter(
        (b) => b.userId === user.id
      );
      setBookings(userBookings);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    try {
      await deleteBooking(id);
      alert("✅ Booking cancelled");
      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (error) {
      console.log(error);
      alert("❌ Failed to cancel booking");
    }
  };

  if (loading) return <h2 className="p-6">Loading bookings...</h2>;

  if (bookings.length === 0)
    return <h2 className="p-6">No bookings yet.</h2>;

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-4">
      {bookings.map((booking) => (
        <div
          key={booking.id}
          className="border p-4 rounded-lg shadow flex justify-between items-center"
        >
          <div>
            <h2 className="text-xl font-bold">{booking.title}</h2>
            <p>Event Date: {booking.eventDate}</p>
            <p>
              Booked On:{" "}
              {new Date(booking.bookingDate).toLocaleString()}
            </p>
            <p className="font-semibold">Price: ₹{booking.price}</p>
          </div>
          <button
            onClick={() => handleDelete(booking.id)}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      ))}
    </div>
  );
}