import { Router } from "express";
import { createProductType } from "../controller/productType/createProductType.js";

const router = Router();

router.post("/", createProductType);

export default router;
