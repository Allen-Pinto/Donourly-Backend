import express from "express";
import Receiver from "../models/receiver.js";

const router = express.Router();

// POST Create receiver
router.post("/", async (req, res, next) => {
  try {
    const receiver = new Receiver(req.body);
    await receiver.save();
    res.status(201).json({ success: true, message: "Receiver profile created", data: receiver });
  } catch (err) { next(err); }
});

// GET All receivers
router.get("/", async (req, res, next) => {
  try {
    const receivers = await Receiver.find().sort({ createdAt: -1 });
    res.json({ success: true, count: receivers.length, data: receivers });
  } catch (err) { next(err); }
});

export default router;
