import mongoose from "mongoose";

const requirementSchema = new mongoose.Schema({
  receiverName: { type: String, required: true },
  receiverEmail: { type: String, required: true, lowercase: true },
  itemType: { type: String, required: true },
  quantity: { type: String, required: true },
  customQuantity: { type: Number },
  urgency: { type: String, enum: ["High", "Medium", "Low"], required: true },
  description: { type: String, required: true },
  govtIdUrl: { type: String, required: true },
  status: { type: String, enum: ["active", "fulfilled"], default: "active" }
}, { timestamps: true });

export default mongoose.model("Requirement", requirementSchema);
