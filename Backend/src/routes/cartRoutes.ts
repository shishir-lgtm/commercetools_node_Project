
import { Router } from "express";
import { createCart } from "../controller/cart/createCart.js";
import {getCartById} from "../controller/cart/getCartByID.js";
import { addLineItemToCart } from "../controller/cart/addLineItemsCArt.js";
import { recalculateCart } from "../controller/cart/reCalculate.js";
const router = Router();

router.post("/", createCart);
router.get("/:id", getCartById);
router.post("/:id/line-items", addLineItemToCart);
router.post("/:id/recalculate", recalculateCart);
export default router;
