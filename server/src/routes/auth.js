import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = Router();

router.post("/login", async (req, res) => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return res.status(503).json({ message: "Admin account is not configured." });
  const validEmail = req.body.email?.toLowerCase() === email.toLowerCase();
  const validPassword = await bcrypt.compare(req.body.password || "", await bcrypt.hash(password, 10));
  if (!validEmail || !validPassword) return res.status(401).json({ message: "Incorrect email or password." });
  const token = jwt.sign({ role: "admin", email }, process.env.JWT_SECRET, { expiresIn: "12h" });
  res.json({ token });
});

export default router;
