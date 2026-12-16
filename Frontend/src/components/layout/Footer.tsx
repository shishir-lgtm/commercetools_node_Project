function Footer() {
  return (
    <footer className="mt-12 bg-neutral-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold">STYLEHUB.</h2>
          <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
            Discover your style with our latest clothing collections.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-400">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/products">Shop</a>
            </li>
            <li>
              <a href="/cart">Cart</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Customer Support</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-400">
            <li>Contact Us</li>
            <li>Shipping Information</li>
            <li>Return Policy</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center text-sm text-gray-500">
        © 2026 StyleHub. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
