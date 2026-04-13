import express from "express";
import { loginUser, registerUser } from "../Controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
// router.post("/logout", authMiddleware, logout);

export default router;