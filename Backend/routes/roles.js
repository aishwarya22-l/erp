import express from "express";
import {
  getRoles,
  getRole,
  createRole,
  updateRole,
  deleteRole,
} from "../Controllers/rolesController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", getRoles);
router.get("/:id", getRole);

router.post("/", roleMiddleware("admin"), createRole);
router.put("/:id", roleMiddleware("admin"), updateRole);
router.delete("/:id", roleMiddleware("admin"), deleteRole);

export default router;
