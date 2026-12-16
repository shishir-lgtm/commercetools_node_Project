
import type { Request, Response } from "express";
import type { TaxCategoryDraft } from "@commercetools/platform-sdk";
import { apiRoot } from "../../client.js";

// Create Tax Category
export async function createTaxCategory(
  req: Request<{}, {}, TaxCategoryDraft>,
  res: Response
): Promise<void> {
  try {
    const taxCategoryData = req.body;

    if (!taxCategoryData.name) {
      res.status(400).json({
        success: false,
        message: "Tax Category name is required",
      });
      return;
    }

    const response = await apiRoot
      .taxCategories()
      .post({
        body: taxCategoryData,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Tax Category created successfully",
      taxCategory: response.body,
    });

  } catch (error: any) {
    console.error("Create Tax Category error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to create Tax Category",
      error: error.message,
      details: error.body,
    });
  }
}

// Get all Tax Categories
export async function getTaxCategories(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const response = await apiRoot
      .taxCategories()
      .get({
        queryArgs: {
          limit: 20,
          offset: 0,
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      total: response.body.total,
      returned: response.body.results.length,
      taxCategories: response.body.results,
    });

  } catch (error: any) {
    console.error("Get Tax Categories error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch Tax Categories",
      error: error.message,
      details: error.body,
    });
  }
}

// Get Tax Category by key
export async function getTaxCategoryByKey(
  req: Request<{ key: string }>,
  res: Response
): Promise<void> {
  try {
    const { key } = req.params;

    const response = await apiRoot
      .taxCategories()
      .withKey({ key })
      .get()
      .execute();

    res.status(200).json({
      success: true,
      taxCategory: response.body,
    });

  } catch (error: any) {
    console.error("Get Tax Category by key error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch Tax Category",
      error: error.message,
      details: error.body,
    });
  }
}
