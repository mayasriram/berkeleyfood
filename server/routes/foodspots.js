import express from "express";
import axios from "axios";
import FoodSpot from "../models/Location.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const spots = await FoodSpot.find();
    res.json(spots);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching food spots" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, description, datetime, location } = req.body;

    // geocoding
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    const geoRes = await axios.get("https://maps.googleapis.com/maps/api/geocode/json", {
      params: { address: location, key: apiKey },
    });

    if (geoRes.data.status !== "OK") {
      return res.status(400).json({ error: "Unable to geocode location" });
    }

    const { lat, lng } = geoRes.data.results[0].geometry.location;

    const newSpot = new FoodSpot({
      name,
      description,
      datetime,
      location,
      lat,
      lng,
    });
    
    await newSpot.save();
    res.status(201).json(newSpot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error adding food spot" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await FoodSpot.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Food spot not found" });
    }
    res.json({ message: "Food spot deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error deleting food spot" });
  }
});

export default router;
