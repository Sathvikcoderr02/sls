import express from "express";
import {login,logout,signup,verify} from "../controllers/auth.controller.js";
import {protectRoute} from "../middleware/auth.middleware.js";

const router=express.Router();
router.post("/signup",signup);
router.post("/login",login);
router.post("/logout",protectRoute,logout);
router.get("/verify",protectRoute,verify);

export default router;