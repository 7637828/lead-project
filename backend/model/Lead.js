import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  source: String,
  status: {
    type: String,
    enum: ["New", "Contacted", "Qualified", "Lost", "Converted"],
    default: "New"
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Lead", leadSchema);
