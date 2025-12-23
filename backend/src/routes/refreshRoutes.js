import express from "express";
import RefreshToken from "../models/refreshToken.js";
import { generateAccessToken, generateRefreshToken } from "../utils/generateToken.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ error: "Refresh token required" });
    }

    const found = await RefreshToken.findOne({ token });
    if (!found) {
      return res.status(401).json({ error: "Invalid refresh token" });
    }

    if (found.expiresAt < new Date()) {
      return res.status(401).json({ error: "Refresh token expired" });
    }

    const newAccessToken = generateAccessToken({ _id: found.user });
    const newRefreshToken = generateRefreshToken({ _id: found.user });

    found.token = newRefreshToken;
    found.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await found.save();

    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
