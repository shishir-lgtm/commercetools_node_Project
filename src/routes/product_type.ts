import { Router } from "express";
import { createProductType } from "../controller/createProductsTypes.js";

const router = Router();

router.post("/", createProductType);

export default router;