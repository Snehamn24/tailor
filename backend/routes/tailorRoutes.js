import express from "express";
import { createTailor, loginTailor } from "../controllers/tailorController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", createTailor);
router.post("/login", loginTailor);

// ✅ Example protected route
router.get("/dashboard-data", verifyToken, (req, res) => {
  res.json({ message: `Hello ${req.user.username}, this is protected data!` });
});

export default router;
