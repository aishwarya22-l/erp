import express from "express";
import {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../Controllers/employeesController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", getEmployees);
router.get("/:id", getEmployee);
router.post("/", roleMiddleware("admin"), createEmployee);
router.put("/:id", roleMiddleware("admin"), updateEmployee);
router.delete("/:id", roleMiddleware("admin"), deleteEmployee);

export default router;
