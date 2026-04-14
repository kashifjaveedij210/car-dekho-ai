import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  fuelType: { type: String, required: true },
  mileage: { type: Number, required: true },
  safetyRating: { type: Number, required: true },
  features: [{ type: String }]
});

export const Car = mongoose.model('Car', carSchema);
