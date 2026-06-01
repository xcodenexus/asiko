"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/cart-store";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { items, setIsOpen } = useCartStore();
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setMobileMenuOpen(false);
    setPrevPathname(pathname);
  }

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? "bg-bg-base/95 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Nav (desktop) / Hamburger (mobile) */}
        <div className="flex items-center md:flex-1">
          <nav className="hidden md:flex items-center gap-8 text-body">
            <NavLink href="/shop" current={pathname}>Shop</NavLink>
            <NavLink href="/#drops" current={pathname}>Drops</NavLink>
            <NavLink href="/lookbook" current={pathname}>Lookbook</NavLink>
            <NavLink href="/about" current={pathname}>About</NavLink>
          </nav>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span
              className={`block h-[1px] w-5 bg-ink-primary transition-all duration-300 origin-center ${
                mobileMenuOpen ? "rotate-45 translate-y-[6px]" : ""
              }`}
            />
            <span
              className={`block h-[1px] w-5 bg-ink-primary transition-all duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1px] w-5 bg-ink-primary transition-all duration-300 origin-center ${
                mobileMenuOpen ? "-rotate-45 -translate-y-[6px]" : ""
              }`}
            />
          </button>
        </div>

        {/* Center: Logo */}
        <Link
          href="/"
          className="text-display-md leading-none absolute left-1/2 -translate-x-1/2"
          onClick={closeMobileMenu}
        >
          ÀSÌKÒ
        </Link>

        {/* Right: Cart */}
        <div className="flex items-center justify-end md:flex-1">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <span className="text-body hidden md:inline-block">Bag [{itemCount}]</span>
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-line bg-bg-base/95 backdrop-blur-md">
          <div className="max-w-screen-2xl mx-auto px-6 py-8 flex flex-col gap-6">
            <MobileNavLink href="/shop" onClick={closeMobileMenu}>Shop</MobileNavLink>
            <MobileNavLink href="/#drops" onClick={closeMobileMenu}>Drops</MobileNavLink>
            <MobileNavLink href="/lookbook" onClick={closeMobileMenu}>Lookbook</MobileNavLink>
            <MobileNavLink href="/about" onClick={closeMobileMenu}>About</MobileNavLink>
          </div>
        </nav>
      )}
    </header>
  );
}

function NavLink({ href, current, children }: { href: string; current: string; children: React.ReactNode }) {
  const isActive = current === href || current.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      className={`relative hover:text-ink-secondary transition-colors ${
        isActive ? "text-ink-primary" : "text-ink-secondary"
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-ink-primary" />
      )}
    </Link>
  );
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="text-body-lg text-ink-primary border-b border-line pb-4 last:border-0 last:pb-0 hover:text-ink-secondary transition-colors"
    >
      {children}
    </Link>
  );
}
