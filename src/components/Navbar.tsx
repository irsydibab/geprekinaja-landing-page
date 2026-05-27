import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Promo", href: "#promo" },
  { label: "Order", href: "#order" },
  { label: "Location", href: "#location" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-surface/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-container-max items-center justify-between px-margin-mobile md:px-margin-desktop">
        <a href="/" className="font-display text-xl font-extrabold text-primary md:text-2xl">
          GeprekinAja
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-tertiary transition hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#order"
          className="hidden rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary md:inline-flex"
        >
          Order Now
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-primary md:hidden"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-outline-variant bg-surface px-margin-mobile py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low hover:text-primary"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#order"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-on-primary"
            >
              Order Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;