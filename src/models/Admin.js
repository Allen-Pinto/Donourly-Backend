import mongoose from "mongoose";

const adminNotificationSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["donation_received", "requirement_posted"],
    required: true,
  },
  title: { type: String, required: true },
  message: { type: String, required: true },
  relatedId: { type: mongoose.Schema.Types.ObjectId, required: true },
  relatedModel: {
    type: String,
    enum: ["Donation", "Requirement", "Receiver"],
    required: true,
  },
  isRead: { type: Boolean, default: false },
}, { timestamps: true });

// ✅ Prevent OverwriteModelError
const AdminNotification =
  mongoose.models.AdminNotification ||
  mongoose.model("AdminNotification", adminNotificationSchema);

export default AdminNotification;
