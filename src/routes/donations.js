import express from "express";
import Donation from "../models/donation.js";
import AdminNotification from "../models/Admin.js";

const router = express.Router();

// POST Create donation
router.post("/", async (req, res, next) => {
  try {
    const donation = new Donation(req.body);
    await donation.save();

    await AdminNotification.create({
      type: "donation_received",
      title: "New Donation Received",
      message: `${donation.donorName} donated ${donation.itemType}`,
      relatedId: donation._id,
      relatedModel: "Donation"
    });

    res.status(201).json({ success: true, message: "Donation created successfully", data: donation });
  } catch (err) { next(err); }
});

// GET All donations
router.get("/", async (req, res, next) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json({ success: true, count: donations.length, data: donations });
  } catch (err) { next(err); }
});

// PUT Reserve donation
router.put("/:id/reserve", async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndUpdate(req.params.id, { status: "reserved" }, { new: true });
    if (!donation) return res.status(404).json({ success: false, message: "Donation not found" });
    res.json({ success: true, message: "Donation reserved successfully", data: donation });
  } catch (err) { next(err); }
});

// PUT Mark as donated
router.put("/:id/donate", async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndUpdate(req.params.id, { status: "donated" }, { new: true });
    if (!donation) return res.status(404).json({ success: false, message: "Donation not found" });
    res.json({ success: true, message: "Donation marked as donated", data: donation });
  } catch (err) { next(err); }
});

export default router;
