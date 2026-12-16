
import type { Request, Response } from "express";
import type { CartDraft } from "@commercetools/platform-sdk";
import { apiRoot } from "../../client.js";

export async function createCart(
  req: Request<{}, {}, CartDraft>,
  res: Response
): Promise<void> {
  try {
    const cartData = req.body;

    if (!cartData.currency) {
      res.status(400).json({
        success: false,
        message: "Currency is required",
      });
      return;
    }

    const response = await apiRoot
      .carts()
      .post({
        body: cartData,
      })
      .execute();

    res.status(201).json({
      success: true,
      message: "Cart created successfully",
      cart: response.body,
    });
  } catch (error: any) {
    console.error("Create Cart error:", error);

    res.status(error.statusCode || 500).json({
      success: false,
      message: "Failed to create Cart",
      error: error.message,
      details: error.body,
    });
  }
}
