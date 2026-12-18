import { useEffect, useState } from "react";

import { fetchCart, recalculateCart } from "../services/CartService";

import CartContent from "../components/cart/ShowCart";
import type { CartData } from "../types/cart";

const cartId = "4a16e909-2d73-41e2-823f-77a16b0c7099";

function Cart() {
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Fetch Cart from backend
  async function loadCart() {
    try {
      setError("");

      const response = await fetchCart(cartId);

      if (!response.success) {
        throw new Error(response.message || "Unable to fetch Cart");
      }

      setCart(response.cart);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to fetch Cart");
    }
  }

  // Initial Cart loading
  useEffect(() => {
    async function initializeCart() {
      try {
        await loadCart();
      } finally {
        setLoading(false);
      }
    }

    initializeCart();
  }, []);

  // Recalculate Cart
  async function handleRecalculateCart() {
    try {
      setRefreshing(true);
      setError("");

      const response = await recalculateCart(cartId);

      if (!response.success) {
        throw new Error(response.message || "Cart recalculation failed");
      }

      setCart(response.cart);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to recalculate Cart",
      );
    } finally {
      setRefreshing(false);
    }
  }

  // Receive updated Cart after applying or removing a discount code
  function handleCartUpdate(updatedCart: CartData) {
    setCart(updatedCart);
    setError("");
  }

  if (loading) {
    return <p>Loading Cart...</p>;
  }

  if (error && !cart) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  if (!cart) {
    return <p>Cart not found.</p>;
  }

  return (
    <div>
      <div className="flex items-center justify-between p-6">
        <h2 className="text-xl font-bold">My Shopping Cart</h2>

        <button
          onClick={handleRecalculateCart}
          disabled={refreshing}
          className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {refreshing ? "Refreshing..." : "Refresh Product Data"}
        </button>
      </div>

      {error && <p className="px-6 text-red-500">{error}</p>}

      <CartContent cart={cart} onCartUpdate={handleCartUpdate} />
    </div>
  );
}

export default Cart;
