import express from "express";
import cors from "cors"

import productRoutes from "./routes/productRoutes.js";
import productTypeRoutes from "./routes/productTypeRoutes.js";
import taxCategoryRoutes from "./routes/taxCategoryRoutes.js";
import loggerMiddleware from "./middleware/loggerMiddleware.js";
import assignTaxCategoryRoutes from "./routes/assignTaxCategoryRoutes.js";
import productDiscountRoutes from "./routes/productDiscountRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // Required if you are sending cookies or Authorization headers
  })
);
// Register request logging before parsers so malformed requests are logged too.
app.use(loggerMiddleware);
app.use(express.json());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/product-types", productTypeRoutes);
app.use("/api/tax-categories", taxCategoryRoutes);
app.use("/api/product-tax-category", assignTaxCategoryRoutes);
app.use("/api/product-discounts", productDiscountRoutes);
app.use("/api/carts", cartRoutes);

export default app;
