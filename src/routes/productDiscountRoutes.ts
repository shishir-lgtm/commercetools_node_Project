
import { Router } from "express";

import {
  createProductDiscount,
  getProductDiscounts,
  getProductDiscountByKey,
} from "../controller/discount/productDiscount.js";

const router = Router();

router.post("/", createProductDiscount);
router.get("/", getProductDiscounts);
router.get("/:key", getProductDiscountByKey);

export default router;
