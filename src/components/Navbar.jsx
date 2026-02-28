import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        Online Events
      </Link>

      <div className="space-x-4">
        <Link to="/" className="hover:text-gray-300">Home</Link>
        {user && <Link to="/bookings" className="hover:text-gray-300">My Bookings</Link>}

        {!user ? (
          <>
            <Link
              to="/login"
              className="bg-white text-black px-4 py-1 rounded hover:bg-gray-200"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <span className="text-sm">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}