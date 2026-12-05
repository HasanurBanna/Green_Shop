"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ShoppingBag,
  UserRound,
  Leaf,
} from "lucide-react";
import { useTheme } from "next-themes";
import Container from "../common/Container";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  // Avoid rendering theme-dependent icons before hydration.
  useState(() => {
    setMounted(true);
  });

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    router.push(`/shop?search=${encodeURIComponent(query)}`);
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site_header">
      <Container className="site_container">
        <div className="navbar">
          {/* Logo */}
          <Link href="/" className="navbar_brand" aria-label="GreenShop home">
            <span className="navbar_brand_icon">
              <Leaf />
            </span>
            <span className="navbar_brand_text">
              Green<span>Shop</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="navbar_navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav_link">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Search */}
          <form
            className="navbar_search desktop_search"
            onSubmit={handleSearch}
            role="search"
          >
            <input
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />

            <button
              type="submit"
              className="navbar_search_button"
              aria-label="Search"
            >
              <Search size={19} />
            </button>
          </form>

          {/* Navbar Actions */}
          <div className="navbar_actions">
            {/* Mobile Search Toggle */}
            <button
              type="button"
              className="icon_button mobile_search_toggle"
              aria-label={mobileSearchOpen ? "Close search" : "Open search"}
              aria-expanded={mobileSearchOpen}
              onClick={() => setMobileSearchOpen((previous) => !previous)}
            >
              {mobileSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              className="icon_button navbar_theme_button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              disabled={!mounted}
            >
              {mounted && theme === "dark" ? (
                <Sun size={20} />
              ) : (
                <Moon size={20} />
              )}
            </button>

            {/* Account */}
            <Link
              href="/account"
              className="icon_button navbar_account"
              aria-label="My account"
            >
              <UserRound size={20} />
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="icon_button navbar_cart"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={20} />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="icon_button mobile_menu_toggle"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((previous) => !previous)}
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        {mobileSearchOpen && (
          <form
            className="navbar_search mobile_search"
            onSubmit={handleSearch}
            role="search"
          >
            <input
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              autoFocus
            />

            <button
              type="submit"
              className="navbar_search_button"
              aria-label="Search"
            >
              <Search size={19} />
            </button>
          </form>
        )}

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="mobile_navigation" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="mobile_nav_link"
                onClick={closeMobileMenu}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}
