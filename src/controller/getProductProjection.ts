import type { Request, Response } from "express";
import { apiRoot } from "../client.js";

export async function getProductProjections(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { key, currency, country } = req.query;

    const response = await apiRoot
      .productProjections()
      .get({
        queryArgs: {
          where: [`key="${key}"`],
          priceCurrency: String(currency),
          priceCountry: String(country),
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      products: response.body.results,
    });
  } catch (error: any) {
    console.error("Product Projection error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch product projections",
      error: error.message,
      details: error.body,
    });
  }
}