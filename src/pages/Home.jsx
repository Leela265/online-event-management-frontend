import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function Home() {
  const { events, loading } = useEvents();

  if (loading) return <h2 className="p-6">Loading events...</h2>;

  return (
    <div className="p-6 grid grid-cols-3 gap-6">
      {events.map((event) => (
        <Link key={event.id} to={`/event/${event.id}`}>
          <div className="border p-4 rounded-lg shadow hover:shadow-lg transition">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-48 object-cover rounded"
            />

            <h2 className="text-xl font-bold mt-2">
              {event.title}
            </h2>

            <p>{event.location}</p>
            <p>{event.date}</p>
            <p className="font-semibold">₹{event.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}