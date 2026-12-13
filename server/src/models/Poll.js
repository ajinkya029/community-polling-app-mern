import mongoose from "mongoose";

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true, maxlength: 80 },
  votes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

const pollSchema = new mongoose.Schema({
  question: { type: String, required: true, trim: true, maxlength: 180 },
  description: { type: String, trim: true, maxlength: 500, default: "" },
  options: { type: [optionSchema], validate: v => v.length >= 2 && v.length <= 6 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  endsAt: { type: Date, default: null },
  isClosed: { type: Boolean, default: false }
}, { timestamps: true });

pollSchema.index({ createdAt: -1 });
export default mongoose.model("Poll", pollSchema);
