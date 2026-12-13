import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  email: { type: String, trim: true, lowercase: true, maxlength: 150 },
  occasion: { type: String, required: true, trim: true, maxlength: 100 },
  date: { type: String, trim: true },
  budget: { type: String, trim: true, maxlength: 80 },
  message: { type: String, trim: true, maxlength: 1500 },
  status: { type: String, enum: ["new", "contacted", "completed"], default: "new" }
}, { timestamps: true });

export default mongoose.model("Inquiry", inquirySchema);
