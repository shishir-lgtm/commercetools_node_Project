
import type { Request, Response } from "express";
import type { ProductDiscountDraft } from "@commercetools/platform-sdk";
import { apiRoot } from "../../client.js";

// Create Product Discount
export async function createProductDiscount(
  req: Request<{}, {}, ProductDiscountDraft>,
  res: Response
): Promise<void> {
  try {
    const discountData = req.body;

    if (
      !discountData.name ||
      !discountData.value ||
      !discountData.predicate ||
      !discountData.sortOrder
    ) {
      res.status(400).json({
        success: false,
        message: "Required discount fields are missing",
      });
      return;
    }

    const response = await apiRoot
      .productDiscounts()
      .post({
        body: discountData,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Product Discount created successfully",
      productDiscount: response.body,
    });
  } catch (error: any) {
    console.error("Create Product Discount error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to create Product Discount",
      error: error.message,
      details: error.body,
    });
  }
}

// Get all Product Discounts
export async function getProductDiscounts(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { limit, offset } = req.query;

    const response = await apiRoot
      .productDiscounts()
      .get({
        queryArgs: {
          limit: limit ? Number(limit) : 20,
          offset: offset ? Number(offset) : 0,
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      total: response.body.total,
      returned: response.body.results.length,
      productDiscounts: response.body.results,
    });
  } catch (error: any) {
    console.error("Get Product Discounts error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch Product Discounts",
      error: error.message,
      details: error.body,
    });
  }
}

// Get Product Discount by key
export async function getProductDiscountByKey(
  req: Request<{ key: string }>,
  res: Response
): Promise<void> {
  try {
    const { key } = req.params;

    const response = await apiRoot
      .productDiscounts()
      .withKey({ key })
      .get()
      .execute();

    res.status(200).json({
      success: true,
      productDiscount: response.body,
    });
  } catch (error: any) {
    console.error("Get Product Discount by key error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch Product Discount",
      error: error.message,
      details: error.body,
    });
  }
}
