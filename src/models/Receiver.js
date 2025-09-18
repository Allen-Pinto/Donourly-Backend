import mongoose from "mongoose";

const receiverSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  location: { type: String, required: true },
  stateCity: { type: String, required: true },
  address: { type: String, required: true },
  whoAreYou: { type: String, enum: ["individual","organization"], required: true },
  atgFormUrl: { type: String },
  description: { type: String },
  donationId: { type: mongoose.Schema.Types.ObjectId, ref: "Donation", default: null }
}, { timestamps: true });

export default mongoose.model("Receiver", receiverSchema);
