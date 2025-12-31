// controllers/tailorController.js
import Tailor from "../models/tailor.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Signup a new user
export const createTailor = async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await Tailor.findOne({ username });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new Tailor({ username, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error creating user" });
  }
};

// Login existing user
export const loginTailor = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Tailor.findOne({ username });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    // ✅ Create JWT token
    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET, // secret from .env
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      username: user.username,
      token, // send token to frontend
    });
  } catch (error) {
    res.status(500).json({ message: "Error logging in" });
  }
};
