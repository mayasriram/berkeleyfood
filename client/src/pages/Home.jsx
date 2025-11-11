import React from "react";
import { Link } from "react-router-dom";
import "../styles/app.css";

export default function HomePage() {
  return (
    <div className="home-container">
      <h2>Welcome to our Free Food Finder!</h2>
      <p>
        Ever craved a good meal or a nice free snack but been unsure of where to find it?
        So have we, and we’ve got your back.
      </p>
      <div className="button-group">
        <Link to="/map" className="button blue-btn">View Map</Link>
        <Link to="/add" className="button gold-btn">Add Food Spot</Link>
      </div>
    </div>
  );
}
