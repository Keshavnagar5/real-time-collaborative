import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { createUser, findUserByEmail } from "../users/user.model.js";
import { generateAccessToken, generateRefreshToken } from "./auth.service.js";

export const register = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { email, password } = req.body;

    // ✅ validation (THIS FIXES 400)
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await createUser({
      id: uuidv4(),
      email,
      password: hashedPassword,
      role: "user"   // lowercase, consistent
    });

    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    return res.json({
      accessToken: generateAccessToken(user),
      refreshToken: generateRefreshToken(user)
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
