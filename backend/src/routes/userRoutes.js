import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import User from "../models/user.js";

const router = express.Router();

// Protected route for any logged-in user
router.get("/profile", protect, async (req, res) => {
  res.json(req.user);
});

// Admin-only route
router.get("/all-users", protect, adminOnly, async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

export default router;
