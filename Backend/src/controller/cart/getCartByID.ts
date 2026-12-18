
import { Request, Response } from "express";
import { apiRoot } from "../../client.js";

export async function getCartById(
  req: Request<{ id: string }>,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;

    const response = await apiRoot
      .carts()
      .withId({ ID: id })
      .get({
        queryArgs: {
          expand: ["discountCodes[*].discountCode"],
        },
      })
      .execute();

    res.status(200).json({
      success: true,
      cart: response.body,
    });
  } catch (error: any) {
    console.error("Get Cart error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to fetch Cart",
      error: error.message,
      details: error.body,
    });
  }
}
