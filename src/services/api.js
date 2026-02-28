import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001",
});

// -------- EVENTS --------
export const getEvents = () => API.get("/events");

export const getEventById = (id) => API.get(`/events/${id}`);

// -------- BOOKINGS --------
export const getBookings = () => API.get("/bookings");

export const createBooking = (data) => API.post("/bookings", data);

export const deleteBooking = (id) => API.delete(`/bookings/${id}`);

// -------- USERS (for Auth) --------
export const getUsers = () => API.get("/users");
export const createUser = (userData) => API.post("/users", userData);