import bcrypt from "bcrypt";
import db from "../config/db.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
// import { sendCodeToEmail } from '../utils/sendEmail.js';
import crypto from "crypto";

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

// register
export const registerUser = async (req, res) => {
  const { username, email, password, role } = req.body;
  const profilePic = req.file ? req.file.path : ""; // Cloudinary URL

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ success: false, error: "All fields are required" });
  }

  try {
    // Check if user exists
    const [userResults] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );
    if (userResults.length > 0) {
      return res
        .status(409)
        .json({ success: false, error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userRole = role || "user";

    // Insert into DB
    const [result] = await db.query(
      "INSERT INTO users (username, email, password, role, profile) VALUES (?, ?, ?, ?, ?)",
      [username, email, hashedPassword, userRole, profilePic],
    );

    // Generate JWT
    const token = jwt.sign(
      { userId: result.insertId, role: userRole },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      profile_pic: profilePic,
      role: userRole,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, error: "Server error: " + error.message });
  }
};
// login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, error: "Email and password are required" });
  }

  try {
    // Check if user exists
    const [userResults] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );
    if (userResults.length === 0) {
      return res
        .status(401)
        .json({ success: false, error: "Invalid email or password" });
    }

    const user = userResults[0];

    // Compare password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res
        .status(401)
        .json({ success: false, error: "Invalid email or password" });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        profile_pic: user.profile, // stored Cloudinary URL
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, error: "Server error: " + error.message });
  }
};
//LOGOUT
export const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
  });

  res.status(200).json({ success: true, message: "Logged out successfully" });
};
