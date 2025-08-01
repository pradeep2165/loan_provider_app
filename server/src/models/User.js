import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["borrower", "admin"], default: "borrower" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);
