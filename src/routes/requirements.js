import express from "express";
import Requirement from "../models/Requirement.js";
import AdminNotification from "../models/Admin.js";

const router = express.Router();

// POST Create requirement
router.post("/", async (req, res, next) => {
  try {
    const requirement = new Requirement(req.body);
    await requirement.save();

    await AdminNotification.create({
      type: "requirement_posted",
      title: "New Requirement Posted",
      message: `${requirement.receiverName} requested ${requirement.itemType}`,
      relatedId: requirement._id,
      relatedModel: "Requirement"
    });

    res.status(201).json({ success: true, message: "Requirement created successfully", data: requirement });
  } catch (err) { next(err); }
});

// GET All requirements
router.get("/", async (req, res, next) => {
  try {
    const requirements = await Requirement.find().sort({ createdAt: -1 });
    res.json({ success: true, count: requirements.length, data: requirements });
  } catch (err) { next(err); }
});

// PUT Fulfill requirement
router.put("/:id/donate", async (req, res, next) => {
  try {
    const requirement = await Requirement.findByIdAndUpdate(req.params.id, { status: "fulfilled" }, { new: true });
    if (!requirement) return res.status(404).json({ success: false, message: "Requirement not found" });
    res.json({ success: true, message: "Requirement fulfilled successfully", data: requirement });
  } catch (err) { next(err); }
});

export default router;
