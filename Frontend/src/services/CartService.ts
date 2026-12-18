
import type {  CartResponse } from "../types/cart";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Reusable API response handler
async function handleCartResponse(response: Response): Promise<CartResponse> {
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(
      data.message || data.error || `Cart request failed: ${response.status}`,
    );
  }

  return data as CartResponse;
}

// Recalculate Cart
export async function recalculateCart(
  cartId: string,
): Promise<CartResponse> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/carts/${cartId}/recalculate`,
      {
        method: "POST",
      },
    );

    return await handleCartResponse(response);
  } catch (error) {
    console.error("Error recalculating Cart:", error);
    throw error;
  }
}

// Fetch Cart

export async function fetchCart(
  cartId: string,
): Promise<CartResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/carts/${cartId}`);

    const data: CartResponse = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to fetch Cart",
      );
    }

    return data;
  } catch (error) {
    console.error("Error fetching Cart:", error);
    throw error;
  }
}


// Apply Discount Code (BOGO, percentage, fixed amount, etc.)
export async function applyDiscountCode(
  cartId: string,
  code: string,
): Promise<CartResponse> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/carts/${cartId}/discount-codes`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      },
    );

    return await handleCartResponse(response);
  } catch (error) {
    console.error("Error applying discount code:", error);
    throw error;
  }
}

// Remove Discount Code
export async function removeDiscountCode(
  cartId: string,
  discountCodeId: string,
): Promise<CartResponse> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/carts/${cartId}/discount-codes/${discountCodeId}`,
      {
        method: "DELETE",
      },
    );

    return await handleCartResponse(response);
  } catch (error) {
    console.error("Error removing discount code:", error);
    throw error;
  }
}
