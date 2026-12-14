
import type { Request, Response } from "express";
import type { ProductDraft } from "@commercetools/platform-sdk";

import { apiRoot } from "../../client.js";
import type { CreateProductRequest } from "../../types/Product.js";

export async function createProduct(
  req: Request<{}, {}, CreateProductRequest>,
  res: Response
): Promise<void> {
  try {
    const {
      name,
      slug,
      productTypeId,
      description,
      key,
      sku,
      size,
      color,
      fabric,
    } = req.body;

    // Validate required fields
    if (
      !name ||
      !slug ||
      !productTypeId ||
      !sku ||
      !size ||
      !color
    ) {
      res.status(400).json({
        success: false,
        message:
          "name, slug, productTypeId, sku, size and color are required",
      });
      return;
    }

    // Build commercetools ProductDraft
    const productDraft: ProductDraft = {
      key,
      name: {
        "en-GB": name,
      },
      slug: {
        "en-GB": slug,
      },
      productType: {
        typeId: "product-type",
        id: productTypeId,
      },
      description: description
        ? { "en-GB": description }
        : undefined,

      masterVariant: {
        sku,
        attributes: [
          {
            name: "clothing-size",
            value: size,
          },
          {
            name: "clothing-color",
            value: color,
          },
          ...(fabric
            ? [{
                name: "clothing-fabric",
                value: fabric,
              }]
            : []),
        ],
      },
    };

    console.log(
      "Product Draft:",
      JSON.stringify(productDraft, null, 2)
    );

    const response = await apiRoot
      .products()
      .post({
        body: productDraft,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: {
        id: response.body.id,
        key: response.body.key,
        version: response.body.version,
        name: response.body.masterData.staged.name,
        productType: response.body.productType,
        masterVariant:
          response.body.masterData.staged.masterVariant,
      },
    });

  } catch (error: any) {
    console.error("Error creating product:", error.message);
    console.error("Status code:", error.statusCode);
    console.error("Response body:", error.body);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
      details: error.body,
    });
  }
}
