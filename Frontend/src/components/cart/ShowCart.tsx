import { useState } from "react";
import { ShoppingBag, Trash2, Minus, Plus, Tag, X } from "lucide-react";

import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

import {
  applyDiscountCode,
  removeDiscountCode,
} from "../../services/CartService";

import type { CartData } from "../../types/cart";

interface CartContentProps {
  cart: CartData;
  onCartUpdate: (updatedCart: CartData) => void;
}

function formatPrice(amount: number, currency: string) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(amount / 100);
}

function CartContent({ cart, onCartUpdate }: CartContentProps) {
  const [discountCode, setDiscountCode] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [discountError, setDiscountError] = useState("");

  const currency = cart.totalPrice.currencyCode;

  // Original subtotal before Product Discounts
  const originalSubtotal = cart.lineItems.reduce(
    (total, item) => total + item.price.value.centAmount * item.quantity,
    0,
  );

  // Product Discount savings
  const productDiscount = cart.lineItems.reduce((total, item) => {
    const originalPrice = item.price.value.centAmount;
    const discountedPrice =
      item.price.discounted?.value.centAmount ?? originalPrice;

    return total + (originalPrice - discountedPrice) * item.quantity;
  }, 0);

  // Find the applied discount code
  const appliedDiscount = cart.discountCodes?.find(
    (discount) => discount.state === "MatchesCart",
  );

  const hasAppliedCode = Boolean(appliedDiscount);

  // Read the actual code from the expanded Discount Code reference
  const appliedCode = appliedDiscount?.discountCode.obj?.code;

  // Identify BOGO promotion
  const isBogoApplied = appliedCode === "BOG01";

  // Calculate BOGO savings.
  // Assumes BOGO is the only Cart Discount affecting these line items.
  const bogoSavings = isBogoApplied
    ? cart.lineItems.reduce((total, item) => {
        const priceAfterProductDiscount =
          item.price.discounted?.value.centAmount ??
          item.price.value.centAmount;

        const priceAfterCartDiscount =
          item.discountedPrice?.value.centAmount ?? priceAfterProductDiscount;

        return (
          total +
          (priceAfterProductDiscount - priceAfterCartDiscount) * item.quantity
        );
      }, 0)
    : 0;

  // Other Cart Discount (not BOGO)
  const otherCartDiscount =
    !isBogoApplied &&
    cart.discountOnTotalPrice &&
    cart.discountOnTotalPrice.discountedAmount.centAmount > 0
      ? cart.discountOnTotalPrice.discountedAmount.centAmount
      : 0;

  async function handleApplyDiscount() {
    if (!discountCode.trim()) {
      setDiscountError("Please enter a discount code.");
      return;
    }

    try {
      setIsApplying(true);
      setDiscountError("");

      const response = await applyDiscountCode(cart.id, discountCode.trim());

      onCartUpdate(response.cart);
      setDiscountCode("");
    } catch (error) {
      setDiscountError(
        error instanceof Error
          ? error.message
          : "Unable to apply discount code.",
      );
    } finally {
      setIsApplying(false);
    }
  }

  async function handleRemoveDiscount() {
    if (!appliedDiscount) return;

    try {
      setIsRemoving(true);
      setDiscountError("");

      const response = await removeDiscountCode(
        cart.id,
        appliedDiscount.discountCode.id,
      );

      onCartUpdate(response.cart);
    } catch (error) {
      setDiscountError(
        error instanceof Error
          ? error.message
          : "Unable to remove discount code.",
      );
    } finally {
      setIsRemoving(false);
    }
  }

  const isDiscountActionPending = isApplying || isRemoving;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="mt-2 text-sm text-gray-500">
            Review your selected products before checkout.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="space-y-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                Your Items ({cart.totalLineItemQuantity ?? 0})
              </h2>

              <Badge variant="secondary">
                {cart.lineItems.length} Products
              </Badge>
            </div>

            {cart.lineItems.map((item) => {
              const size = item.variant.attributes.find(
                (attribute) => attribute.name === "clothing-size",
              )?.value;

              const color = item.variant.attributes.find(
                (attribute) => attribute.name === "clothing-color",
              )?.value;

              // Final unit price: Cart Discount first, Product Discount second
              const finalUnitPrice =
                item.discountedPrice?.value.centAmount ??
                item.price.discounted?.value.centAmount ??
                item.price.value.centAmount;

              const originalUnitPrice = item.price.value.centAmount;
              const hasItemDiscount = finalUnitPrice < originalUnitPrice;

              const image = item.variant.images[0]?.url;

              return (
                <Card
                  key={item.id}
                  className="flex flex-col gap-5 p-4 sm:flex-row"
                >
                  {image ? (
                    <img
                      src={image}
                      alt={item.name["en-GB"] ?? "Product"}
                      className="h-40 w-full rounded-lg object-cover sm:w-36"
                    />
                  ) : (
                    <div className="flex h-40 w-full items-center justify-center rounded-lg bg-gray-100 sm:w-36">
                      <ShoppingBag className="h-10 w-10 text-gray-400" />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">
                        {item.name["en-GB"] ?? "Product"}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        SKU: {item.variant.sku ?? "N/A"}
                      </p>

                      <p className="mt-2 text-sm text-gray-500">
                        Size: {size ?? "N/A"} | Color: {color ?? "N/A"}
                      </p>

                      {isBogoApplied &&
                        item.productKey === "blue-cotton-shirt" && (
                          <Badge variant="secondary" className="mt-2">
                            Buy 1 Get 1 Free promotion
                          </Badge>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Button variant="outline" size="icon" disabled>
                          <Minus className="h-4 w-4" />
                        </Button>

                        <span>{item.quantity}</span>

                        <Button variant="outline" size="icon" disabled>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="text-right">
                        <p className="font-bold">
                          {formatPrice(finalUnitPrice, currency)}
                        </p>

                        {hasItemDiscount && (
                          <p className="text-sm text-gray-400 line-through">
                            {formatPrice(originalUnitPrice, currency)}
                          </p>
                        )}

                        <p className="mt-1 text-xs text-gray-500">
                          Line total:{" "}
                          {formatPrice(item.totalPrice.centAmount, currency)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="self-end text-red-500"
                    disabled
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </Card>
              );
            })}

            <Button
              variant="outline"
              onClick={() => window.location.assign("/")}
            >
              Continue Shopping
            </Button>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-6 space-y-5 p-6">
              <h2 className="text-xl font-semibold">Order Summary</h2>

              {/* Discount Code */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Discount code</label>

                {hasAppliedCode ? (
                  <div className="flex items-center justify-between rounded-md border border-green-200 bg-green-50 p-3">
                    <div className="flex items-center gap-2 text-sm text-green-700">
                      <Tag className="h-4 w-4" />
                      <div>
                        <p className="font-medium">
                          {isBogoApplied
                            ? "Buy 1 Get 1 Free"
                            : "Discount code applied"}
                        </p>

                        <p className="text-xs">
                          Code: {appliedCode ?? "Applied"}
                        </p>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleRemoveDiscount}
                      disabled={isDiscountActionPending}
                      className="text-red-500"
                      aria-label="Remove discount code"
                    >
                      {isRemoving ? "..." : <X className="h-4 w-4" />}
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(event) => setDiscountCode(event.target.value)}
                      placeholder="Enter discount code"
                      disabled={isDiscountActionPending}
                      className="min-w-0 flex-1 rounded-md border px-3 py-2 text-sm"
                    />

                    <Button
                      onClick={handleApplyDiscount}
                      disabled={isDiscountActionPending || !discountCode.trim()}
                    >
                      {isApplying ? "Applying..." : "Apply"}
                    </Button>
                  </div>
                )}

                {discountError && (
                  <p className="text-sm text-red-600">{discountError}</p>
                )}
              </div>

              {/* BOGO Promotion Details */}
              {isBogoApplied && bogoSavings > 0 && (
                <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                  <div className="flex items-center gap-2 text-green-700">
                    <Tag className="h-4 w-4" />
                    <p className="font-semibold">Buy 1 Get 1 Free</p>
                  </div>

                  <p className="mt-1 text-xs text-green-700">
                    Your BOGO promotion has been applied successfully.
                  </p>

                  <div className="mt-3 flex justify-between text-sm font-medium text-green-700">
                    <span>BOGO savings</span>
                    <span>-{formatPrice(bogoSavings, currency)}</span>
                  </div>
                </div>
              )}

              <div className="border-t" />

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Original Price</span>
                  <span>{formatPrice(originalSubtotal, currency)}</span>
                </div>

                {productDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Product Discount</span>
                    <span>-{formatPrice(productDiscount, currency)}</span>
                  </div>
                )}

                {bogoSavings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>BOGO Discount</span>
                    <span>-{formatPrice(bogoSavings, currency)}</span>
                  </div>
                )}

                {otherCartDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Cart Discount</span>
                    <span>-{formatPrice(otherCartDiscount, currency)}</span>
                  </div>
                )}

                {cart.taxedPrice && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Net Amount</span>
                      <span>
                        {formatPrice(
                          cart.taxedPrice.totalNet.centAmount,
                          currency,
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Included Tax</span>
                      <span>
                        {formatPrice(
                          cart.taxedPrice.totalTax.centAmount,
                          currency,
                        )}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>
                    {formatPrice(cart.totalPrice.centAmount, currency)}
                  </span>
                </div>
              </div>

              <Button className="w-full" size="lg" disabled>
                Proceed to Checkout
              </Button>

              <p className="text-center text-xs text-gray-500">
                Taxes are included in the displayed price.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartContent;
