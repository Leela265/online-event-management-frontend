import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../services/api";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createUser(form);
      alert("Sign Up Successful!");
      navigate("/login");
    } catch {
      alert("Sign Up Failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={handleSubmit} className="border p-8 rounded-lg shadow w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Sign Up</h1>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} className="w-full border p-2 mb-4 rounded" required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} className="w-full border p-2 mb-4 rounded" required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} className="w-full border p-2 mb-4 rounded" required />
        <button className="w-full bg-black text-white py-2 rounded">Sign Up</button>
      </form>
    </div>
  );
}