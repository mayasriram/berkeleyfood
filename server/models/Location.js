import mongoose from "mongoose";

const foodSpotSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  datetime: { type: String, required: true },
  location: { type: String, required: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
});

const FoodSpot = mongoose.model("FoodSpot", foodSpotSchema);
export default FoodSpot;