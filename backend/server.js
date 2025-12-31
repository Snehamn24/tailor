import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import connectDB from "./config/db.js";
import tailorRoutes from "./routes/tailorRoutes.js";

dotenv.config(); // Load environment variables

const app = express();
connectDB(); // Connect to MongoDB

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api", tailorRoutes);

// ----------------------
// Serve React Frontend in Production
// ----------------------
const __dirname = path.resolve(); // Required for ES modules

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/client/build")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "/client/build", "index.html"));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
