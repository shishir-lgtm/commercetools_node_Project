import { Card } from "../ui/Card";
const categories = [
  {
    name: "Men",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600",
  },
  {
    name: "Women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600",
  },
];

function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Explore
        </p>
        <h2 className="mt-2 text-3xl font-bold">Shop by Category</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {categories.map((category) => (
          <Card
            key={category.name}
            className="group relative h-72 overflow-hidden border-0 p-0"
          >
            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-6">
              <h3 className="text-2xl font-bold text-white">{category.name}</h3>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default Categories;
