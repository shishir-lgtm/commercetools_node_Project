
import { Router } from "express";

import {
  createTaxCategory,
  getTaxCategories,
} from "../controller/taxCateogry/taxCategoryController.js";
const router = Router();

// Create Tax Category
console.log("Tax Category routes loaded");
router.post("/", (req, res, next) => {
  console.log("POST Tax Category route hit");
  next();
}, createTaxCategory);

// Get all Tax Categories
router.get("/", getTaxCategories);

export default router;
