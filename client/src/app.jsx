import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar";
import Home from "./pages/Home";
import MapPage from "./pages/MapPage";
import AddLocation from "./pages/AddLocation";
import "./styles/app.css";

export default function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/add" element={<AddLocation />} />
      </Routes>
    </Router>
  );
}
