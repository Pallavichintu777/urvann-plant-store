import mongoose from "mongoose";

const plantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  imageUrl: { type: String, default: "" },
  categories: { type: [String], default: [] }, // ✅ array of strings
  inStock: { type: Boolean, default: true },
});

// ✅ Correct way: export default
const Plant = mongoose.model("Plant", plantSchema);
export default Plant;
