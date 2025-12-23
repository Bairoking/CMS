import express from "express";
import RefreshToken from "../models/refreshToken.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { token } = req.body;

    await RefreshToken.findOneAndDelete({ token });

    res.json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
