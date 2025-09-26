import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.route.js";
import uploadRoutes from "./routes/upload.route.js";
import facultyRoutes from "./routes/faculty.route.js";
import heroImageRoutes from "./routes/heroImage.route.js";
import eventRoutes from "./routes/event.route.js";
import {connectDB} from "./lib/db.js";
import cookieParser from "cookie-parser";
import productRoutes from "./routes/product.route.js";
import cartRoutes from "./routes/cart.route.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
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

// Serve static files (PDFs)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use("/api/auth",authRoutes);
app.use("/api/products",productRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/upload",uploadRoutes);
app.use("/api/faculty",facultyRoutes);
app.use("/api/hero-image",heroImageRoutes);
app.use("/api/events",eventRoutes);
app.listen(PORT,()=>{
    console.log("Server is running on "+PORT);
    connectDB();
});

