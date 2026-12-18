
import { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function removeDiscountCode(
  req: Request<{ id: string; discountCodeId: string }>,
  res: Response
): Promise<void> {
  try {
    const { id, discountCodeId } = req.params;

    if (!discountCodeId) {
      res.status(400).json({
        success: false,
        message: "Discount code ID is required",
      });
      return;
    }

    // Fetch latest Cart version
    const currentCart = await apiRoot
      .carts()
      .withId({ ID: id })
      .get()
      .execute();

    const currentVersion = currentCart.body.version;

    // Check whether this discount code exists in the Cart
    const appliedDiscount = currentCart.body.discountCodes.find(
      (item) => item.discountCode.id === discountCodeId
    );

    if (!appliedDiscount) {
      res.status(404).json({
        success: false,
        message: "Discount code is not applied to this Cart",
      });
      return;
    }

    // Remove discount code
    const updatedCart = await apiRoot
      .carts()
      .withId({ ID: id })
      .post({
        body: {
          version: currentVersion,
          actions: [
            {
              action: "removeDiscountCode",
              discountCode: {
                typeId: "discount-code",
                id: discountCodeId,
              },
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Discount code removed successfully",
      cart: updatedCart.body,
    });
  } catch (error: any) {
    console.error("Remove Discount Code Error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to remove discount code",
      error: error.message,
      details: error.body,
    });
  }
}
