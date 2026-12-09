import { Router } from "express";
import { apiRoot } from "../client.js";

const router = Router();

// GET /api/products
router.get("/", async (req, res) => {
  try {
    const response = await apiRoot
      .products()
      .get({
        queryArgs: {
          limit: 10,
          offset: 0,
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      total: response.body.total,
      count: response.body.count,
      products: response.body.results,
    });

  } catch (error) {
    console.error("Error fetching products:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
});

export default router;