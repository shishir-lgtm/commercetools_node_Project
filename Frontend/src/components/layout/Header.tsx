import { ShoppingBag, Search, User, Menu } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

function Header() {
  return (
    <header className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold tracking-tight">
          STYLE<span className="text-primary">HUB.</span>
        </h1>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="/" className="text-sm font-medium hover:text-primary">
            Home
          </a>
          <a
            href="/products"
            className="text-sm font-medium hover:text-primary"
          >
            Shop
          </a>
          <a
            href="/categories"
            className="text-sm font-medium hover:text-primary"
          >
            Categories
          </a>
          <a href="/about" className="text-sm font-medium hover:text-primary">
            About
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input placeholder="Search products..." className="w-52 pl-9" />
          </div>

          <Button variant="ghost" size="icon">
            <User />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            render={<a href="/cart" aria-label="Shopping cart" />}
          >
            <ShoppingBag />
          </Button>
        </div>

        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu />
        </Button>
      </div>
    </header>
  );
}

export default Header;
