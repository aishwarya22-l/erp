import express from "express";
import {
  getOrders,
  getOrder,
  createOrder,
  updateOrder,
  deleteOrder,
} from "../Controllers/ordersController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", getOrders);
router.get("/:id", getOrder);
router.post("/", roleMiddleware("admin"), createOrder);
router.put("/:id", roleMiddleware("admin"), updateOrder);
router.delete("/:id", roleMiddleware("admin"), deleteOrder);

export default router;
