
import type { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function addLineItemToCart(
  req: Request<
    { id: string },
    {},
    { variantId: number; quantity: number }
  >,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { variantId, quantity } = req.body;

    if (!variantId || !quantity || quantity <= 0) {
      res.status(400).json({
        success: false,
        message: "Valid variantId and quantity are required",
      });
      return;
    }

    // Fetch the latest Cart version
    const cartResponse = await apiRoot
      .carts()
      .withId({ ID: id })
      .get()
      .execute();

    // Add Blue Cotton Shirt to the Cart
    const updateResponse = await apiRoot
      .carts()
      .withId({ ID: id })
      .post({
        body: {
          version: cartResponse.body.version,
          actions: [
            {
              action: "addLineItem",
              productId: "f39cf7c1-ea55-40bd-a885-78615080d1e8",
              variantId,
              quantity,
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Blue Cotton Shirt added to Cart successfully",
      cart: updateResponse.body,
    });
  } catch (error: any) {
    console.error("Add Line Item error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to add product to Cart",
      error: error.message,
      details: error.body,
    });
  }
}
