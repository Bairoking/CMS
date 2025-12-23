import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import roleRoutes from "./routes/roleRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { seedRoles } from "./utils/seedRoles.js";
import refreshRoutes from "./routes/refreshRoutes.js";
import logoutRoutes from "./routes/logoutRoutes.js";

dotenv.config();

const app = express();

// Connect to DB first, THEN seed roles:
connectDB().then(() => {
  console.log("DB connected. Seeding roles...");
  seedRoles();
});

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth/refresh", refreshRoutes);
app.use("/api/auth/logout", logoutRoutes);

export default app;
