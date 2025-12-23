import express from "express";
import { createRole, updateRolePermissions, assignRoleToUser } from "../controllers/roleController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js"; // we treat adminOnly as superadmin for now

const router = express.Router();

// Only superadmin/admin can create/update roles
router.post("/", protect, adminOnly, createRole);
router.put("/:roleId/permissions", protect, adminOnly, updateRolePermissions);
router.post("/assign/:userId", protect, adminOnly, assignRoleToUser);

export default router;
