
import { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function recalculateCart(
  req: Request<{ id: string }>,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;

    // Step 1: Fetch the latest Cart version
    const currentCart = await apiRoot
      .carts()
      .withId({ ID: id })
      .get()
      .execute();

    const currentVersion = currentCart.body.version;

    // Step 2: Recalculate the Cart and refresh Product data
    const updatedCart = await apiRoot
      .carts()
      .withId({ ID: id })
      .post({
        body: {
          version: currentVersion,
          actions: [
            {
              action: "recalculate",
              updateProductData: true,
            },
          ],
        },
      })
      .execute();

    // Step 3: Return the updated Cart
    res.status(200).json({
      success: true,
      message: "Cart recalculated successfully",
      cart: updatedCart.body,
    });

  } catch (error: any) {
    console.error("Recalculate Cart error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to recalculate Cart",
      error: error.message,
      details: error.body,
    });
  }
}
