import express from "express";
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from "../Controllers/tasksController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", roleMiddleware("admin"), createTask);
router.put("/:id", roleMiddleware("admin"), updateTask);
router.delete("/:id", roleMiddleware("admin"), deleteTask);

export default router;
