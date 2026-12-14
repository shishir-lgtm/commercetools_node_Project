
import type { Request, Response } from "express";
import type { ProductTypeDraft } from "@commercetools/platform-sdk";

import { apiRoot } from "../../client.js";
import type { CreateProductTypeRequest } from "../../types/ProductsType.js";

export async function createProductType(
  req: Request<{}, {}, CreateProductTypeRequest>,
  res: Response
): Promise<void> {
  try {
    const {
      key,
      name,
      description,
      attributes,
    } = req.body;

    // Basic validation
    if (!key || !name || !description || !attributes) {
      res.status(400).json({
        success: false,
        message: "key, name, description and attributes are required",
      });
      return;
    }

    // Convert incoming data into commercetools ProductTypeDraft
    const productTypeDraft: ProductTypeDraft = {
      key,
      name,
      description,
      attributes,
    };

    // Create Product Type in commercetools
    const response = await apiRoot
      .productTypes()
      .post({
        body: productTypeDraft,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Product Type created successfully",
      productType: {
        id: response.body.id,
        key: response.body.key,
        name: response.body.name,
        description: response.body.description,
        attributes: response.body.attributes,
      },
    });

  } catch (error) {
    console.error("Error creating Product Type:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create Product Type",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
