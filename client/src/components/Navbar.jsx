import React from "react";
import { Link } from "react-router-dom";
import "../styles/app.css";

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="nav-title">Berkeley Free Food Finder</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/map">Map</Link>
        <Link to="/add">Add Location</Link>
      </div>
    </nav>
  );
}
