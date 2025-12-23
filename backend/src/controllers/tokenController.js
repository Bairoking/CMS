import jwt from "jsonwebtoken";
import RefreshToken from "../models/refreshToken.js";
import User from "../models/user.js";
import { generateAccessToken, generateRefreshToken } from "../utils/generateToken.js";

export const refreshToken = async (req, res) => {
  const { token } = req.body;

  if (!token) return res.status(400).json({ message: "Refresh token required" });

  const saved = await RefreshToken.findOne({ token });

  if (!saved) return res.status(403).json({ message: "Invalid refresh token" });
  if (saved.expiresAt < new Date()) return res.status(403).json({ message: "Refresh token expired" });

  const user = await User.findById(saved.user);
  if (!user) return res.status(404).json({ message: "User not found" });

  const newAccessToken = generateAccessToken(user);
  const newRefreshToken = generateRefreshToken(user);

  // Replace refresh token
  saved.token = newRefreshToken;
  saved.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  await saved.save();

  res.json({
    accessToken: newAccessToken,
    refreshToken: newRefreshToken
  });
};


// Logout - remove refresh token server-side
export const logout = async (req, res) => {
  const { token } = req.body;

  if (!token) return res.status(400).json({ message: "Token required" });

  await RefreshToken.findOneAndDelete({ token });

  res.json({ message: "Logged out successfully" });
};

