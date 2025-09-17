import express from "express";
import {
  getAllFaculty,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  getFacultyById,
  addPublication,
  updatePublication,
  deletePublication,
  getAllPublications
} from "../controllers/faculty.controller.js";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public routes - anyone can view faculty and publications
router.get("/", getAllFaculty);
router.get("/publications", getAllPublications);
router.get("/:id", getFacultyById);

// Admin routes - require authentication and admin role
router.post("/", protectRoute, adminRoute, createFaculty);
router.put("/:id", protectRoute, adminRoute, updateFaculty);
router.delete("/:id", protectRoute, adminRoute, deleteFaculty);

// Publication management routes - require authentication (faculty can manage their own)
router.post("/:id/publications", protectRoute, addPublication);
router.put("/:id/publications/:publicationId", protectRoute, updatePublication);
router.delete("/:id/publications/:publicationId", protectRoute, deletePublication);

export default router;
