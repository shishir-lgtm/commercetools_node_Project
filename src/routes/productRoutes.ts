import { Router } from "express";
import { getProducts } from "../controller/getProdcuts.js";
import { getFilteredProducts } from "../controller/getFilteredProducts.js";
import {getProductProjections} from "../controller/getProductProjection.js";
import { searchProducts } from "../controller/searchProducts.js";
import { createProduct } from "../controller/createProducts.js";
import { priceAndPublishProduct } from "../controller/publishProduct.js";
const router = Router();

// GET /api/products
router.get("/",getProducts);
router.get("/projections", getProductProjections);
router.get("/filtered",getFilteredProducts);
router.post("/search", searchProducts);
router.post('/create',createProduct);
router.post('/price-and-publish', priceAndPublishProduct);

export default router;