
import { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function addDiscountCode(
  req: Request<{ id: string }>,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { code } = req.body;

    // Validate the incoming discount code
    if (!code || typeof code !== "string" || !code.trim()) {
      res.status(400).json({
        success: false,
        message: "Discount code is required",
      });
      return;
    }

    // Get the latest Cart version
    const currentCart = await apiRoot
      .carts()
      .withId({ ID: id })
      .get()
      .execute();

    const currentVersion = currentCart.body.version;

    // Add the discount code to the Cart
    const updatedCart = await apiRoot
      .carts()
      .withId({ ID: id })
      .post({
        body: {
          version: currentVersion,
          actions: [
            {
              action: "addDiscountCode",
              code: code.trim(),
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Discount code applied successfully",
      cart: updatedCart.body,
    });
  } catch (error: any) {
    console.error("Add Discount Code Error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to apply discount code",
      error: error.message,
      details: error.body,
    });
  }
}
