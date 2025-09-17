import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.route.js";
import uploadRoutes from "./routes/upload.route.js";
import facultyRoutes from "./routes/faculty.route.js";
import heroImageRoutes from "./routes/heroImage.route.js";
import {connectDB} from "./lib/db.js";
import cookieParser from "cookie-parser";
import productRoutes from "./routes/product.route.js";
import cartRoutes from "./routes/cart.route.js";
dotenv.config(); 


const app=express();
const PORT=process.env.PORT ;

// CORS configuration
app.use(cors({
  origin: 'http://localhost:3000', // Frontend URL
  credentials: true // Allow cookies
}));

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authRoutes);
app.use("/api/products",productRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/upload",uploadRoutes);
app.use("/api/faculty",facultyRoutes);
app.use("/api/hero-image",heroImageRoutes);
app.listen(PORT,()=>{
    console.log("Server is running on "+PORT);
    connectDB();
});

