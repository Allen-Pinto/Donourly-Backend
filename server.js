import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.js";

// Routes
import donationRoutes from "./src/routes/donations.js";
import requirementRoutes from "./src/routes/requirements.js";
import receiverRoutes from "./src/routes/receivers.js";
import adminRoutes from "./src/routes/admin.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Connect to DB
connectDB();

// Middleware
app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://donourly-frontend-18.vercel.app" // <- add this
  ],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/donations", donationRoutes);
app.use("/api/requirements", requirementRoutes);
app.use("/api/receivers", receiverRoutes);
app.use("/api/admin", adminRoutes);

// Test route
app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "Donourly API is working!" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong",
    error: process.env.NODE_ENV === "production" ? {} : err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
