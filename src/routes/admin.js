import express from "express";
import Donation from "../models/Donation.js";
import Requirement from "../models/Requirement.js";
import Receiver from "../models/Receiver.js";
import AdminNotification from "../models/Admin.js";

const router = express.Router();

// GET notifications
router.get("/notifications", async (req, res, next) => {
  try {
    const notifications = await AdminNotification.find().sort({ createdAt: -1 });
    res.json({ success: true, data: notifications });
  } catch (err) { next(err); }
});

// PUT Mark notification as read
router.put("/notifications/:id/read", async (req, res, next) => {
  try {
    const notif = await AdminNotification.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
    if (!notif) return res.status(404).json({ success: false, message: "Notification not found" });
    res.json({ success: true, data: notif });
  } catch (err) { next(err); }
});

// GET stats
router.get("/stats", async (req, res, next) => {
  try {
    const totalDonations = await Donation.countDocuments();
    const activeDonations = await Donation.countDocuments({ status: "available" });
    const completedDonations = await Donation.countDocuments({ status: "donated" });
    const totalRequirements = await Requirement.countDocuments();
    const activeRequirements = await Requirement.countDocuments({ status: "active" });
    const totalReceivers = await Receiver.countDocuments();

    res.json({
      success: true,
      data: { totalDonations, activeDonations, completedDonations, totalRequirements, activeRequirements, totalReceivers }
    });
  } catch (err) { next(err); }
});

export default router;
