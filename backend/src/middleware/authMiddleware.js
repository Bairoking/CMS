import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const protect = async (req, res, next) => {
  try {
    let token = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
    if (!token)
      return res.status(401).json({ success: false, message: "Not authorized, token missing" });

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }

    // The FIX → populate role details including permissions
    const user = await User.findById(decoded.id)
      .select("-password -refreshToken")
      .populate("role"); // <-- IMPORTANT

    if (!user)
      return res.status(401).json({ success: false, message: "User no longer exists" });

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

