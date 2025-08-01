import express from "express";
import LoanProduct from "../models/LoanProduct.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// list active
router.get("/", async (req, res) => {
  const products = await LoanProduct.find({ active: true });
  res.json(products);
});

// create (admin ideally, no role guard here yet)
router.post("/", protect, async (req, res) => {
  const product = await LoanProduct.create(req.body);
  res.status(201).json(product);
});

export default router;
