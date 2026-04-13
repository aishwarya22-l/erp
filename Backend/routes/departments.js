import express from "express";
import {
  getDepartments,
  getDepartment,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../Controllers/departmentsController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", getDepartments);
router.get("/:id", getDepartment);
router.post("/", roleMiddleware("admin"), createDepartment);
router.put("/:id", roleMiddleware("admin"), updateDepartment);
router.delete("/:id", roleMiddleware("admin"), deleteDepartment);

export default router;
