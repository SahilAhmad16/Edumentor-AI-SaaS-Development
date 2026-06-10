import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";
import { z } from "zod";
import { env } from "../config/env";
import { UserModel } from "../models/User";
import { validateBody } from "../middleware/validate";

const router = Router();

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(8),
});

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

function signToken(payload: { id: string; role: "user" | "admin"; email: string }) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });
}

router.post("/register", validateBody(registerSchema), async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await UserModel.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email already in use" });

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await UserModel.create({ name, email, passwordHash, role: "user", provider: "local" });
  const token = signToken({ id: String(user._id), role: user.role, email: user.email });
  return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

router.post("/login", validateBody(loginSchema), async (req, res) => {
  const { email, password } = req.body;
  const user = await UserModel.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ id: String(user._id), role: user.role, email: user.email });
  return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

router.post("/google", async (req, res) => {
  const { email, name } = req.body as { email?: string; name?: string };
  if (!email || !name) return res.status(400).json({ message: "Google profile data missing" });

  let user = await UserModel.findOne({ email });
  if (!user) {
    user = await UserModel.create({
      name,
      email,
      passwordHash: await bcrypt.hash(randomUUID(), 10),
      provider: "google",
      role: "user",
    });
  }

  const token = signToken({ id: String(user._id), role: user.role, email: user.email });
  return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

export default router;