
import { Router } from "express";
import { createCart } from "../controller/cart/createCart.js";
import {getCartById} from "../controller/cart/getCartByID.js";
import { addLineItemToCart } from "../controller/cart/addLineItemsCart.js";
import { recalculateCart } from "../controller/cart/reCalculate.js";
import { addDiscountCode } from "../controller/cart/addDiscountCode.js";
import { removeDiscountCode } from "../controller/cart/removeDiscountCode.js";
const router = Router();

router.post("/", createCart);
router.get("/:id", getCartById);
router.post("/:id/line-items", addLineItemToCart);
router.post("/:id/recalculate", recalculateCart);
router.post("/:id/discount-codes",addDiscountCode)
router.delete("/:id/discount-codes/:discountCodeId", removeDiscountCode);
export default router;
