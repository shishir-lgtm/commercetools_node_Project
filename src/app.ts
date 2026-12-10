import express from "express";
import productRoutes from "./routes/productRoutes.js";
import productTypeRoutes from "./routes/product_type.js";
import loggerMiddleware from "./middleware/loggerMiddleware.js";
const app = express();

// Middleware
app.use(express.json());
app.use(loggerMiddleware);

// Routes
app.use("/api/products", productRoutes);
app.use("/api/product-types", productTypeRoutes);

export default app;