import React, { useEffect, useState } from "react";
import axios from "axios";
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from "@react-google-maps/api";
import { Link } from "react-router-dom";
import "../styles/app.css";

const containerStyle = {
  width: "100%",
  height: "80vh",
};

const center = { lat: 37.8715, lng: -122.2730 };

const MapPage = () => {
  const [locations, setLocations] = useState([]);
  const [selected, setSelected] = useState(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/foodspots");
        setLocations(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);


  if (!isLoaded) return <div>Loading map...</div>;

  return (
    <div className="map-page">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={14}>
        {locations.map((loc) => (
          <Marker key={loc._id} position={{ lat: loc.lat, lng: loc.lng }} onClick={() => setSelected(loc)} />
        ))}
        {selected && (
            <InfoWindow
                position={{ lat: selected.lat, lng: selected.lng }}
                onCloseClick={() => setSelected(null)}
            >
                <div>
                <h3>{selected.name}</h3>
                <p>{selected.description}</p>
                <p><strong>{selected.datetime}</strong></p>

                <button className="delete-btn"
                    onClick={async () => {
                        if (confirm("Are you sure you want to delete this location?")) {
                        try {
                            await axios.delete(`http://localhost:5000/api/foodspots/${selected._id}`);
                            alert("Location deleted!");
                            setSelected(null);
                            setLocations(prev => prev.filter(loc => loc._id !== selected._id));
                        } catch (err) {
                            console.error(err);
                            alert("Error deleting location");
                        }
                        }
                    }}
                > 
                    Delete 
                </button>
                </div>
            </InfoWindow>
            )}
      </GoogleMap>
      <Link to="/add" className="button gold-btn add-map-btn">Add Food Spot</Link>
    </div>
  );
};

export default MapPage;
