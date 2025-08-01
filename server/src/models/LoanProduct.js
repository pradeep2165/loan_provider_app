import mongoose from "mongoose";

const loanProductSchema = new mongoose.Schema({
  name: String,
  description: String,
  interestRateAnnual: Number,
  termMonths: Number,
  maxAmount: Number,
  minAmount: Number,
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("LoanProduct", loanProductSchema);
