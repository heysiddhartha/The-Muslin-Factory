import { motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

interface SiteHeaderProps {
  currentPage: "home" | "about" | "collection" | "blog" | "contact" | "account";
  cartCount: number;
  onCartClick: () => void;
}

const NAV_ITEMS = [
  { key: "home", label: "Home", href: "/" },
  { key: "about", label: "About Us", href: "/about" },
  { key: "collection", label: "Collection", href: "/collection" },
  { key: "blog", label: "Blog", href: "/blog" },
  { key: "contact", label: "Contact Us", href: "/contact" },
  { key: "account", label: "Account", href: "/account" },
] as const;

export default function SiteHeader({ currentPage, cartCount, onCartClick }: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-warm-gold/15 bg-background/85 shadow-[0_1px_8px_rgba(139,107,82,0.06)] backdrop-blur-lg">
      <div className="container flex items-center justify-between py-4">
        <motion.a
          href="/"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display text-2xl tracking-tight text-primary md:text-3xl"
        >
          The Muslin Factory
        </motion.a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item, index) => (
            <motion.a
              key={item.key}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              href={item.href}
              className={`font-serif text-base font-semibold uppercase tracking-[0.12em] transition-colors ${
                currentPage === item.key ? "text-primary" : "hover:text-primary"
              }`}
            >
              {item.label}
            </motion.a>
          ))}

          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            onClick={onCartClick}
            className="relative transition-colors hover:text-primary"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs text-white">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button
            type="button"
            onClick={onCartClick}
            className="relative transition-colors hover:text-primary"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="transition-colors hover:text-primary"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="border-t border-border bg-background md:hidden">
          <div className="container flex flex-col gap-4 py-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={`font-serif text-base font-semibold uppercase tracking-[0.12em] transition-colors ${
                  currentPage === item.key ? "text-primary" : "hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
