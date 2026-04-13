import express from "express";
import { getDashboardSummary } from "../Controllers/dashboardController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);
router.get("/summary", roleMiddleware("admin"), getDashboardSummary);

export default router;
