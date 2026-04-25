import { motion } from "framer-motion";
import { ArrowRight, Building, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import CartDrawer from "../components/CartDrawer";
import SiteHeader from "../components/SiteHeader";
import { useCart } from "../hooks/useCart";
import { useCartCheckout } from "../hooks/useCartCheckout";

const replayViewport = { once: false, amount: 0.2 } as const;

const CONTACT_DETAILS = [
  {
    title: "Visit Us",
    detail: "18/30 Thiruvengadam Street, West Mambalam, Chennai 600033",
    subdetail: "Branches: Surat | Tirupur | Bangalore",
    icon: MapPin,
  },
  {
    title: "Call Us",
    detail: "+91 9500134411",
    subdetail: "+91 9444022297 | +91 8754981411",
    icon: Phone,
  },
  {
    title: "WhatsApp",
    detail: "+91 9500134411",
    subdetail: "Share your requirement for faster support",
    icon: MessageCircle,
  },
  {
    title: "Mail Us",
    detail: "info@muslinfactory.com",
    subdetail: "For bulk orders, sampling, and private label enquiries",
    icon: Mail,
  },
];

export default function Contact() {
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
      <SiteHeader currentPage="contact" cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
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
        <section className="relative overflow-hidden px-4 pb-16 pt-20 md:px-0 md:pb-20 md:pt-28">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-[7%] top-14 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-[10%] h-64 w-64 rounded-full bg-secondary/18 blur-3xl" />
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
                Let&apos;s Talk
              </span>
              <h1 className="font-display text-5xl leading-none md:text-7xl">
                Contact Muslin Factory for fabric, garment, and bulk enquiries
              </h1>
              <p className="mx-auto mt-6 max-w-2xl font-serif text-base text-foreground/70 md:text-lg">
                A dedicated contact page inspired by Muslin Factory’s direct enquiry style, adapted into a
                cleaner editorial layout for your site.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="px-4 pb-14 md:px-0 md:pb-16">
          <div className="container grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {CONTACT_DETAILS.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={replayViewport}
                  transition={{ delay: index * 0.08, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  className="rounded-[1.75rem] border border-primary/12 bg-white/72 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-primary/8 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-display text-3xl leading-tight">{item.title}</h2>
                  <p className="mt-4 font-serif text-base leading-7 text-foreground/78">{item.detail}</p>
                  <p className="mt-3 text-sm leading-6 text-foreground/55">{item.subdetail}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="px-4 pb-20 md:px-0 md:pb-28">
          <div className="container grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden rounded-[2rem] border border-primary/12 bg-[linear-gradient(180deg,rgba(255,250,246,0.96),rgba(244,235,228,0.94))] shadow-[0_24px_70px_rgba(129,104,86,0.1)]"
            >
              <div className="p-8 md:p-10">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Enquire Now
                </span>
                <h2 className="mt-4 font-display text-4xl leading-[0.96] md:text-5xl">
                  Tell us what you want to develop
                </h2>
                <p className="mt-5 max-w-xl font-serif text-base leading-8 text-foreground/68">
                  Reach out for muslin garments, printed muslin, crushed muslin, private label work, or large
                  quantity orders. Share your product type, quantity, colours, prints, or finish requirements.
                </p>

                <form className="mt-8 space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <input type="text" placeholder="Name" className="rounded-2xl border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                    <input type="email" placeholder="Email" className="rounded-2xl border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <input type="text" placeholder="Phone" className="rounded-2xl border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                    <input type="text" placeholder="Company / Brand" className="rounded-2xl border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                  </div>
                  <textarea rows={6} placeholder="Share your requirement..." className="w-full rounded-[1.5rem] border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <a
                      href="https://wa.me/919500134411"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary"
                    >
                      Prefer WhatsApp? Chat directly
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-[0_14px_35px_rgba(116,84,61,0.18)] transition hover:bg-primary/90"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-8"
            >
              <div className="overflow-hidden rounded-[2rem] border border-primary/12 bg-white/72 shadow-[0_24px_70px_rgba(129,104,86,0.1)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps?q=13.0381343,80.2226958&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full"
                  />
                </div>
              </div>

              <div className="rounded-[2rem] border border-primary/12 bg-white/72 p-7 shadow-[0_20px_55px_rgba(129,104,86,0.08)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-primary/8 text-primary">
                    <Building className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                      Head Office
                    </span>
                    <h3 className="mt-2 font-display text-3xl leading-tight">Muslin Factory</h3>
                  </div>
                </div>
                <p className="mt-5 font-serif text-base leading-8 text-foreground/68">
                  18/30 Thiruvengadam Street, West Mambalam, Chennai 600033
                </p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=13.0381343,80.2226958"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary"
                >
                  Get Directions
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
