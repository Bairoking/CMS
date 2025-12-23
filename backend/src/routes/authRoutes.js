import express from "express";
import { register, login } from "../controllers/authController.js";
import { refreshToken, logout } from "../controllers/tokenController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refreshToken);
router.post("/logout", logout);

export default router;
