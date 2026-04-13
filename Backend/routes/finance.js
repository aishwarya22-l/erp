import express from "express";
import {
  getFinance,
  getFinanceItem,
  createFinance,
  updateFinance,
  deleteFinance,
} from "../Controllers/financeController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", getFinance);
router.get("/:id", getFinanceItem);
router.post("/", roleMiddleware("admin"), createFinance);
router.put("/:id", roleMiddleware("admin"), updateFinance);
router.delete("/:id", roleMiddleware("admin"), deleteFinance);

export default router;
