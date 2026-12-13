import { Router } from "express";
import Inquiry from "../models/Inquiry.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { name, phone, occasion } = req.body;
    if (!name || !phone || !occasion) return res.status(400).json({ message: "Please add your name, phone number and occasion." });
    const inquiry = await Inquiry.create(req.body);
    res.status(201).json({ message: "Thank you! Your enquiry has been received.", inquiryId: inquiry._id });
  } catch (err) { next(err); }
});

router.get("/", requireAdmin, async (_req, res, next) => {
  try { res.json(await Inquiry.find().sort({ createdAt: -1 })); }
  catch (err) { next(err); }
});

router.patch("/:id", requireAdmin, async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!inquiry) return res.status(404).json({ message: "Enquiry not found." });
    res.json(inquiry);
  } catch (err) { next(err); }
});

export default router;
