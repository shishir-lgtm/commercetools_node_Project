import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
function HeroBanner() {
  return (
    <section className="relative mx-auto mt-6 max-w-7xl overflow-hidden rounded-2xl bg-neutral-900">
      <div className="grid min-h-[450px] items-center md:grid-cols-2">
        <div className="z-10 space-y-6 px-8 py-12 text-white md:px-16">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-300">
            New Collection 2026
          </span>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Upgrade Your
            <span className="block text-gray-400">Everyday Style.</span>
          </h1>

          <p className="max-w-md text-gray-300">
            Discover clothing designed for comfort, confidence and your everyday
            lifestyle.
          </p>

          <Button size="lg" className="gap-2">
            Explore Collection
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="h-full min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
            alt="Fashion collection"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
