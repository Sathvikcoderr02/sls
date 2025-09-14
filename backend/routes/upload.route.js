import express from "express";
import { uploadFacultyPhoto, deleteFacultyPhoto, uploadMiddleware } from "../controllers/upload.controller.js";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

// Upload faculty photo
router.post("/faculty-photo", protectRoute, adminRoute, uploadMiddleware, uploadFacultyPhoto);

// Delete faculty photo
router.delete("/faculty-photo/:publicId", protectRoute, adminRoute, deleteFacultyPhoto);

export default router;
