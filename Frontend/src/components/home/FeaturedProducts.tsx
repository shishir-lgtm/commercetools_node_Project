import { ShoppingCart } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
const products = [
  {
    id: 1,
    name: "Blue Cotton Shirt",
    price: 2250,
    oldPrice: 2500,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    tag: "10% OFF",
  },
  {
    id: 2,
    name: "Classic White Shirt",
    price: 1899,
    oldPrice: 2199,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600",
    tag: "SALE",
  },
  {
    id: 3,
    name: "Casual Denim Jacket",
    price: 2999,
    oldPrice: 3499,
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600",
    tag: "POPULAR",
  },
  {
    id: 4,
    name: "Everyday T-Shirt",
    price: 999,
    oldPrice: 1299,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    tag: "NEW",
  },
];

function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Collection
          </p>
          <h2 className="mt-2 text-3xl font-bold">Featured Products</h2>
        </div>

        <Button variant="outline">View All</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden border-0 shadow-sm">
            <div className="relative h-64 overflow-hidden bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />

              <Badge className="absolute left-3 top-3">{product.tag}</Badge>
            </div>

            <div className="space-y-3 p-4">
              <h3 className="font-semibold">{product.name}</h3>

              <div className="flex items-center gap-3">
                <span className="font-bold">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>

                <span className="text-sm text-gray-400 line-through">
                  ₹{product.oldPrice.toLocaleString("en-IN")}
                </span>
              </div>

              <Button className="w-full gap-2">
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
