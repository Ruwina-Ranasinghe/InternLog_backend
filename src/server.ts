import path from "node:path";
import dotenv from "dotenv";

// ----------------------------
// Load environment variables first
// ----------------------------
dotenv.config({ path: path.resolve(__dirname, "../config/.env") });

// Validate required environment variables
if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not defined in .env");
if (!process.env.JWT_REFRESH_SECRET) throw new Error("JWT_REFRESH_SECRET is not defined in .env");
if (!process.env.MONGO_URL) throw new Error("MONGO_URL is not defined in .env");

// ----------------------------
// Now import the rest
// ----------------------------
import express from "express";
import cors from "cors";
import connectDB from "./data_access/db";
import { routes } from "./routes";

// Connect to MongoDB
connectDB();

// Initialize Express
const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Register routes
routes(app);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
