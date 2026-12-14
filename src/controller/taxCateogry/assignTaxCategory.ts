import type { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function assignTaxCategory(
  req: Request<{ key: string }, {}, { taxCategoryId: string }>,
  res: Response
): Promise<void> {
  try {
    const { key } = req.params;
    const { taxCategoryId } = req.body;

    if (!taxCategoryId) {
      res.status(400).json({
        success: false,
        message: "taxCategoryId is required",
      });
      return;
    }

    // 1. Fetch the latest product version
    const productResponse = await apiRoot
      .products()
      .withKey({ key })
      .get()
      .execute();

    const currentVersion = productResponse.body.version;

    // 2. Assign the Tax Category
    const updateResponse = await apiRoot
      .products()
      .withKey({ key })
      .post({
        body: {
          version: currentVersion,
          actions: [
            {
              action: "setTaxCategory",
              taxCategory: {
                typeId: "tax-category",
                id: taxCategoryId,
              },
            },
          ],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      message: "Tax Category assigned successfully",
      product: updateResponse.body,
    });
  } catch (error: any) {
    console.error("Assign Tax Category error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to assign Tax Category",
      error: error.message,
      details: error.body,
    });
  }
}