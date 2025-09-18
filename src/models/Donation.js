import mongoose from "mongoose";

const donationSchema = new mongoose.Schema({
  donorName: { type: String, required: true, trim: true },
  donorEmail: { type: String, required: true, trim: true, lowercase: true },
  itemType: {
    type: String,
    required: true,
    enum: ['clothes','food','water','toiletries','blankets','stationery','electronics','books','medicines','toys','shoes','other']
  },
  customItem: { type: String, trim: true },
  itemCondition: { type: String, required: true, enum: ['new', 'used', 'refurbished'] },
  conditionStatus: { type: String, required: true, enum: ['good', 'fair', 'poor'] },
  description: { type: String, required: true, trim: true },
  imageUrl: { type: String, default: null },
  status: { type: String, enum: ['available','reserved','donated'], default: 'available' },
  receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "Receiver", default: null }
}, { timestamps: true });

export default mongoose.model("Donation", donationSchema);
