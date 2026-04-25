import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import CartDrawer from "../components/CartDrawer";
import SiteHeader from "../components/SiteHeader";
import { useCart } from "../hooks/useCart";
import { useCartCheckout } from "../hooks/useCartCheckout";

const replayViewport = { once: false, amount: 0.2 } as const;

export default function About() {
  const {
    cart,
    cartCount,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();
  const { handleCheckout, checkoutLabel, checkoutError } = useCartCheckout({
    cart,
    clearCart,
    closeCart: () => setIsCartOpen(false),
  });

  return (
    <div className="min-h-screen bg-background text-foreground texture-linen">
      <SiteHeader currentPage="about" cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <CartDrawer
        cart={cart}
        cartCount={cartCount}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={handleCheckout}
        checkoutLabel={checkoutLabel}
        checkoutError={checkoutError}
      />

      <main className="pt-16">
        <section className="relative overflow-hidden px-4 pb-14 pt-20 md:px-0 md:pb-20 md:pt-28">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-[7%] top-12 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-[10%] h-56 w-56 rounded-full bg-accent/14 blur-3xl" />
          </div>

          <div className="container relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="mx-auto max-w-4xl text-center"
            >
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.24em] text-primary">
                About Asera Fabrics
              </span>
              <h1 className="font-display text-5xl leading-none md:text-7xl">
                The story behind Muslin Factory and our fabric legacy
              </h1>
              <p className="mx-auto mt-6 max-w-2xl font-serif text-base text-foreground/70 md:text-lg">
                A dedicated overview of the same brand story from your home page, now with room to breathe as
                its own elegant destination.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="px-4 pb-24 md:px-0 md:pb-32">
          <div className="container">
            <div className="grid items-center gap-12 md:grid-cols-2 md:gap-24">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={replayViewport}
                transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <span className="mb-4 block text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  About Muslin Factory
                </span>
                <h2 className="mb-6 font-display text-4xl leading-tight text-foreground md:text-5xl">
                  About Muslin Factory <span className="italic">and Our Fabric</span>
                </h2>
                <p className="mb-6 font-serif text-base leading-relaxed text-foreground/70 md:text-lg">
                  With over 40 years of expertise in the textile industry, Asera Group has proudly expanded its
                  legacy by launching a new venture in 2019, specializing in the manufacturing of premium
                  Muslin Cotton products. We are passionate about creating ultra-soft, 100% cotton muslin
                  fabrics and garments, positioning ourselves as pioneers in the muslin industry.
                </p>
                <p className="mb-8 font-serif text-base leading-relaxed text-foreground/70 md:text-lg">
                  At Asera Group, we are committed to providing exceptional quality at competitive prices. We
                  maintain an extensive stock of crushed and plain muslin fabrics in a wide variety of colors
                  and prints. Whether you're looking for bulk production, branded garments, or private
                  labeling, we are ready to cater to your specific needs.
                </p>
                <p className="mb-8 font-serif text-base leading-relaxed text-foreground/70 md:text-lg">
                  Explore a world of unmatched trust and craftsmanship, with{" "}
                  <a
                    href="https://muslinfactory.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    muslinfactory.com
                  </a>
                  . To learn more about Asera Group&apos;s Fabric Division, visit{" "}
                  <a
                    href="https://aserafabric.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    aserafabric.com
                  </a>
                  .
                </p>
                <a
                  href="/collection"
                  className="group inline-flex items-center gap-3 border-b-2 border-foreground pb-2 text-sm font-bold uppercase tracking-[0.15em] transition-all hover:border-primary hover:text-primary"
                >
                  Explore Our Collection
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92, rotate: 1.5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={replayViewport}
                transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative aspect-square"
              >
                <div className="absolute -left-4 top-10 h-28 w-28 rounded-full bg-secondary/18 blur-3xl" />
                <div className="absolute -right-3 bottom-10 h-32 w-32 rounded-full bg-accent/16 blur-3xl" />
                <div className="absolute inset-5 rounded-[2rem] border border-white/35" />

                <div className="relative h-full overflow-hidden rounded-[2rem] border border-warm-gold/18 bg-[linear-gradient(180deg,rgba(255,249,244,0.88),rgba(245,236,229,0.8))] p-4 shadow-[0_24px_70px_rgba(116,84,61,0.14)] backdrop-blur-sm">
                  <div className="relative h-full overflow-hidden rounded-[1.55rem] bg-[#f7efe9]">
                    <motion.img
                      src="public/asera.webp"
                      alt="Asera Fabrics"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      animate={{ scale: [1, 1.04, 1], y: [0, -10, 0] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full w-full object-cover saturate-[0.82] sepia-[0.08] contrast-[0.94]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(141,110,99,0.08),rgba(141,110,99,0.22))] mix-blend-multiply" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(216,163,177,0.14),transparent_28%)]" />
                    <div className="absolute inset-0 ring-1 ring-white/30" />
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-16 flex justify-center"
            >
              <a
                href="/"
                className="rounded-full border border-foreground/20 px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                Back to Home
              </a>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
