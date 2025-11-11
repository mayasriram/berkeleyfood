import React, { useState } from "react";
import axios from "axios";
import "../styles/app.css";

export default function AddLocation() {
  const [form, setForm] = useState({ name: "", description: "", datetime: "", location: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/foodspots", form);
      alert("Location added successfully!");
      setForm({ name: "", description: "", datetime: "", location: "" });
    } catch (err) {
      alert("Error adding location.");
    }
  };

  return (
    <div className="add-page">
      <h2>Add Food Spot</h2>
      <form onSubmit={handleSubmit}>
        <label>Food Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Description</label>
        <input name="description" value={form.description} onChange={handleChange} required />

        <label>Date/Time</label>
        <input name="datetime" value={form.datetime} onChange={handleChange} required />

        <label>Location</label>
        <input name="location" value={form.location} onChange={handleChange} required />

        <button type="submit" className="button gold-btn">Submit</button>
      </form>
    </div>
  );
}
