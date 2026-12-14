
import type { Request, Response } from "express";
import type {
  ProductSearchRequest,
  SearchAndExpression,
  SearchFullTextExpression,
} from "@commercetools/platform-sdk";

import { apiRoot } from "../../client.js";

export async function searchProducts(
  req: Request<{}, {}, ProductSearchRequest>,
  res: Response
): Promise<void> {
  try {
    const searchRequest = req.body;

    // 1. Validate search text
    if (!searchRequest?.query) {
      res.status(400).json({
        success: false,
        message: "Search query is required",
      });
      return;
    }

    // 2. Execute Product Search
    const response = await apiRoot
      .products()
      .search()
      .post({
        body: searchRequest,
      })
      .execute();

    // 3. Return matching results
    res.status(200).json({
      success: true,
      total: response.body.total,
      returned: response.body.results.length,
      offset: response.body.offset,
      limit: response.body.limit,
      results: response.body.results,
    });

  } catch (error: any) {
    console.error("Product Search error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Product search failed",
      error: error.message,
      details: error.body,
    });
  }
}
