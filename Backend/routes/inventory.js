import express from "express";
import {
  getInventory,
  getInventoryItem,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
} from "../Controllers/inventoryController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", getInventory);
router.get("/:id", getInventoryItem);
router.post("/", roleMiddleware("admin"), createInventoryItem);
router.put("/:id", roleMiddleware("admin"), updateInventoryItem);
router.delete("/:id", roleMiddleware("admin"), deleteInventoryItem);

export default router;
