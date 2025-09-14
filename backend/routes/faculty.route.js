import express from "express";
import {
  getAllFaculty,
  createFaculty,
  updateFaculty,
  deleteFaculty
} from "../controllers/faculty.controller.js";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public route - anyone can view faculty
router.get("/", getAllFaculty);

// Admin routes - require authentication and admin role
router.post("/", protectRoute, adminRoute, createFaculty);
router.put("/:id", protectRoute, adminRoute, updateFaculty);
router.delete("/:id", protectRoute, adminRoute, deleteFaculty);

export default router;
