import { Router } from "express";
import { assignTaxCategory } from "../controller/taxCateogry/assignTaxCategory.js";

const router = Router();

// POST /api/product-tax-category/:key
router.post("/:key", assignTaxCategory);

export default router;
