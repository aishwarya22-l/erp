import express from "express";
import {
  getVendors,
  getVendor,
  createVendor,
  updateVendor,
  deleteVendor,
} from "../Controllers/vendorsController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", getVendors);
router.get("/:id", getVendor);
router.post("/", roleMiddleware("admin"), createVendor);
router.put("/:id", roleMiddleware("admin"), updateVendor);
router.delete("/:id", roleMiddleware("admin"), deleteVendor);

export default router;
