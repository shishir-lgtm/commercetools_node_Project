import { filterProducts } from "../../utility/filterProducts.js";
import type { Request, Response } from "express";
export async function getFilteredProducts(req: Request, res: Response): Promise<void> {
  try {
    const products = await filterProducts();
    res.status(200).json({
      success: true,
      products: products,
    });
  } catch (error) {
    console.error("Error fetching filtered products:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch filtered products",
    });
  }
}
