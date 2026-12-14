// Get Tax Category by key
import { Request, Response } from "express";
import { apiRoot } from "../../client.js";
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