
import type { Request, Response } from "express";
import { apiRoot } from "../../../client.js";

interface PriceRequest {
  key: string;
  currencyCode: string;
  centAmount: number;
  country: string;
}

export async function priceAndPublishProduct(
  req: Request<{}, {}, PriceRequest>,
  res: Response
): Promise<void> {
  try {
    const { key, currencyCode, centAmount, country } = req.body;

    // 1. Validate request body
    if (!key || !currencyCode || !country ||
        !Number.isInteger(centAmount) || centAmount <= 0) {
      res.status(400).json({
        success: false,
        message: "Valid key, currencyCode, centAmount and country are required",
      });
      return;
    }

    // 2. Fetch latest product
    const productResponse = await apiRoot
      .products()
      .withKey({ key })
      .get()
      .execute();

    const product = productResponse.body;

    // 3. Get version and master variant SKU
    const currentVersion = product.version;
    const masterVariantSku =
      product.masterData.staged.masterVariant.sku;

    // 4. Prevent adding the same country/currency price twice
  const existingPrices =
  product.masterData.staged.masterVariant.prices ?? [];

const priceAlreadyExists = existingPrices.some(
  (price) =>
    price.value.currencyCode === currencyCode &&
    price.country === country
);

    if (priceAlreadyExists) {
      res.status(409).json({
        success: false,
        message: `A ${currencyCode} price for ${country} already exists`,
      });
      return;
    }

    // 5. Add the new price to the master variant
    const priceResponse = await apiRoot
      .products()
      .withKey({ key })
      .post({
        body: {
          version: currentVersion,
          actions: [
            {
              action: "addPrice",
              sku: masterVariantSku,
              staged: true,
              price: {
                value: {
                  currencyCode,
                  centAmount,
                },
                country,
              },
            },
          ],
        },
      })
      .execute();

    // 6. Get the latest version
    const updatedVersion = priceResponse.body.version;

    // 7. Publish using the updated version
    const publishResponse = await apiRoot
      .products()
      .withKey({ key })
      .post({
        body: {
          version: updatedVersion,
          actions: [
            {
              action: "publish",
            },
          ],
        },
      })
      .execute();

    // 8. Return result
    res.status(200).json({
      success: true,
      message: "Price added and product published successfully",
      product: {
        id: publishResponse.body.id,
        key: publishResponse.body.key,
        version: publishResponse.body.version,
        published: publishResponse.body.masterData.published,
        name: publishResponse.body.masterData.current.name,
        masterVariant:
          publishResponse.body.masterData.current.masterVariant,
      },
    });
  } catch (error: any) {
    console.error("Price and publish error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to add price and publish product",
      error: error.message,
      details: error.body,
    });
  }
}
