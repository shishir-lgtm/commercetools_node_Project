import { Router } from "express";
import { getProducts } from "../controller/product/getProducts.js";
import { getFilteredProducts } from "../controller/product/getFilteredProducts.js";
import { getProductProjections } from "../controller/product/projections/getProductProjection.js";
import { searchProducts } from "../controller/product/searchProducts.js";
import { createProduct } from "../controller/product/createProduct.js";
import { priceAndPublishProduct } from "../controller/product/projections/publishProduct.js";
const router = Router();

// GET /api/products
router.get("/", getProducts);
router.get("/projections", getProductProjections);
router.get("/filtered", getFilteredProducts);
router.post("/search", searchProducts);
router.post("/create", createProduct);
router.post("/price-and-publish", priceAndPublishProduct);

export default router;
