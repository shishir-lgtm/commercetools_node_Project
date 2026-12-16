import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

const cartItems = [
  {
    id: 1,
    name: "Blue Cotton Shirt",
    category: "Men's Clothing",
    size: "M",
    color: "Blue",
    price: 2250,
    originalPrice: 2500,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
  },
  {
    id: 2,
    name: "Classic White Shirt",
    category: "Men's Clothing",
    size: "L",
    color: "White",
    price: 1899,
    originalPrice: 2199,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400",
  },
];

function Cart() {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const originalTotal = cartItems.reduce(
    (total, item) => total + item.originalPrice * item.quantity,
    0,
  );

  const savings = originalTotal - subtotal;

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
                Your Items ({cartItems.length})
              </h2>
              <Badge variant="secondary">2 Products</Badge>
            </div>

            {cartItems.map((item) => (
              <Card
                key={item.id}
                className="flex flex-col gap-5 p-4 sm:flex-row"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-40 w-full rounded-lg object-cover sm:w-36"
                />

                <div className="flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.category}
                    </p>
                    <p className="mt-2 text-sm text-gray-500">
                      Size: {item.size} | Color: {item.color}
                    </p>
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
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                      <p className="text-sm text-gray-400 line-through">
                        ₹{item.originalPrice.toLocaleString("en-IN")}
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
            ))}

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

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Original Price</span>
                  <span>₹{originalTotal.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{savings.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <Button className="w-full" size="lg" disabled>
                Proceed to Checkout
              </Button>

              <p className="text-center text-xs text-gray-500">
                Taxes and shipping are subject to checkout calculation.
              </p>
            </Card>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm text-gray-500">
          <ShoppingBag className="h-4 w-4" />
          Your shopping experience starts here.
        </div>
      </div>
    </div>
  );
}

export default Cart;
