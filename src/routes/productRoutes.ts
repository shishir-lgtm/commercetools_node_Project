import { Router } from "express";
import { getProducts } from "../controller/getProdcuts.js";
import { getFilteredProducts } from "../controller/getFilteredProducts.js";
import { createProduct } from "../controller/createProducts.js";
const router = Router();

// GET /api/products
router.get("/",getProducts);
router.get("/filtered",getFilteredProducts);
router.post('/create',createProduct);

export default router;