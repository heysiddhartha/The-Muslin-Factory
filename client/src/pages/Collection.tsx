import { motion } from "framer-motion";
import { ArrowRight, Home as HomeIcon, Scissors, Shirt } from "lucide-react";
import { useMemo, useState } from "react";
import CartDrawer from "../components/CartDrawer";
import SiteHeader from "../components/SiteHeader";
import { trpc } from "../lib/trpc";
import {
  COLLECTION_FAMILIES,
} from "../data/collectionData";
import { useCart } from "../hooks/useCart";
import { useCartCheckout } from "../hooks/useCartCheckout";

const replayViewport = { once: false, amount: 0.2 } as const;
const resolveAssetPath = (path: string) =>
  path.startsWith("http") || path.startsWith("/") ? path : `/${path.replace(/^\/?public\//, "")}`;

const PRINTED_USES = [
  {
    title: "Clothing",
    description:
      "Printed muslin works beautifully for dresses, tops, scarves, tunics, and children’s wear with softness and breathable comfort.",
    icon: Shirt,
  },
  {
    title: "Home Decor",
    description:
      "Curtains, cushion covers, dohars, and table textiles all benefit from printed muslin’s airy drape and softer surface story.",
    icon: HomeIcon,
  },
  {
    title: "Crafts & Art Projects",
    description:
      "Printed muslin is ideal for patchwork, accessories, swaddles, nursery products, and handmade projects with playful visual character.",
    icon: Scissors,
  },
];

export default function Collection() {
  const {
    cart,
    cartCount,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();
  const { handleCheckout, checkoutLabel, checkoutError } = useCartCheckout({
    cart,
    clearCart,
    closeCart: () => setIsCartOpen(false),
  });
  const [activeFamily, setActiveFamily] = useState("printed");
  const catalogQuery = trpc.catalog.list.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
  });
  const catalogProducts = catalogQuery.data ?? [];

  const selectedFamily =
    COLLECTION_FAMILIES.find((family) => family.slug === activeFamily) ?? COLLECTION_FAMILIES[0];
  const garmentProducts = useMemo(
    () =>
      catalogProducts.filter(
        (product) => product.familySlug === "garments" || product.productKind === "garment",
      ),
    [catalogProducts],
  );
  const printedDesigns = useMemo(
    () =>
      catalogProducts.filter(
        (product) => product.familySlug === "printed" && product.productKind === "design",
      ),
    [catalogProducts],
  );
  const crushedDesigns = useMemo(
    () =>
      catalogProducts.filter(
        (product) => product.familySlug === "crushed" && product.productKind === "design",
      ),
    [catalogProducts],
  );

  return (
    <div className="min-h-screen bg-background text-foreground texture-linen">
      <SiteHeader currentPage="collection" cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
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
        <section className="relative overflow-hidden px-4 pb-16 pt-20 md:px-0 md:pb-24 md:pt-28">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-[6%] top-14 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-[10%] h-64 w-64 rounded-full bg-secondary/18 blur-3xl" />
          </div>

          <div className="container relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
              className="mx-auto max-w-4xl text-center"
            >
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.24em] text-primary">
                Our Products
              </span>
              <h1 className="font-display text-5xl leading-none md:text-7xl">
                Printed muslin and crushed muslin, now given top priority
              </h1>
              <p className="mx-auto mt-6 max-w-2xl font-serif text-base text-foreground/70 md:text-lg">
                Inspired by Muslin Factory’s product focus, this page now leads with printed and crushed
                muslin fabric ranges, while garments stay available as an enquiry-led collection.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ delay: 0.08, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
              {COLLECTION_FAMILIES.map((family) => {
                const isActive = family.slug === activeFamily;

                return (
                  <button
                    key={family.id}
                    type="button"
                    onClick={() => setActiveFamily(family.slug)}
                    className={`rounded-full border px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                      isActive
                        ? "border-primary bg-primary text-background shadow-[0_12px_30px_rgba(116,84,63,0.2)]"
                        : "border-primary/15 bg-white/70 text-foreground/65 hover:border-primary/35 hover:text-primary"
                    }`}
                  >
                    {family.title}
                  </button>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="px-4 pb-12 md:px-0 md:pb-16">
          <div className="container">
            <motion.article
              key={selectedFamily.slug}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="grid overflow-hidden rounded-[2rem] border border-primary/12 bg-white/75 shadow-[0_26px_70px_rgba(129,104,86,0.12)] backdrop-blur-xl md:grid-cols-[1.08fr_0.92fr]"
            >
              <div className="relative min-h-[340px] overflow-hidden md:min-h-[480px]">
                <img
                  src={resolveAssetPath(selectedFamily.coverImage)}
                  alt={selectedFamily.title}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/5 to-transparent" />
              </div>

              <div className="flex flex-col justify-center px-6 py-8 md:px-10 md:py-12">
                <span className="mb-4 inline-flex w-fit rounded-full bg-primary/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {selectedFamily.eyebrow}
                </span>
                <h2 className="font-display text-3xl leading-tight md:text-5xl">{selectedFamily.title}</h2>
                <p className="mt-5 font-serif text-base leading-8 text-foreground/70 md:text-lg">
                  {selectedFamily.description}
                </p>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {selectedFamily.gallery.slice(0, 4).map((image, index) => (
                    <div key={image} className="overflow-hidden rounded-[1.25rem] border border-primary/10 bg-muted/40">
                      <img
                        src={resolveAssetPath(image)}
                        alt={`${selectedFamily.title} ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[1.1/1] h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          </div>
        </section>

        <section className="px-4 pb-10 md:px-0 md:pb-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  Printed Muslin Fabric
                </span>
                <h2 className="font-display text-4xl md:text-5xl">Printed muslin uses and ready-stock range</h2>
              </div>
              <p className="max-w-xl font-serif text-sm leading-7 text-foreground/60 md:text-base">
                Built in the spirit of the reference page: what printed muslin is used for, followed by a
                design-led range grid that you can keep expanding.
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
              {PRINTED_USES.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={replayViewport}
                    transition={{ delay: index * 0.08, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                    className="rounded-[1.75rem] border border-primary/12 bg-white/75 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-primary/8 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-3xl">{item.title}</h3>
                    <p className="mt-4 font-serif text-sm leading-7 text-foreground/65">{item.description}</p>
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {printedDesigns.map((design, index) => (
                <motion.article
                  key={design.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={replayViewport}
                  transition={{ delay: index * 0.04, duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
                  className="group overflow-hidden rounded-[1.75rem] border border-primary/12 bg-white/75 shadow-[0_20px_55px_rgba(129,104,86,0.08)]"
                >
                  <div className="relative aspect-[1/1] overflow-hidden">
                    <img
                      src={resolveAssetPath(design.image)}
                      alt={design.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/84 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary backdrop-blur-md">
                      {design.code || "Printed"}
                    </span>
                  </div>
                  <div className="px-5 py-5">
                    <h3 className="font-display text-2xl leading-tight">{design.name}</h3>
                    <p className="mt-2 text-xs uppercase tracking-[0.16em] text-foreground/45">
                      {design.note || design.category || "Printed muslin fabric"}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: design.id + 1000,
                          name: `${design.code ? `${design.code} ` : ""}${design.name}`,
                          price: design.price ?? 0,
                          image: resolveAssetPath(design.image),
                        })
                      }
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary"
                    >
                      Add to Cart
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-10 rounded-[2rem] border border-primary/12 bg-[linear-gradient(180deg,rgba(255,251,248,0.96),rgba(245,236,229,0.92))] p-7 shadow-[0_20px_55px_rgba(129,104,86,0.08)] md:p-9"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Printed Muslin Customization
              </span>
              <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <h3 className="font-display text-3xl leading-tight md:text-4xl">
                    Need a custom printed muslin development?
                  </h3>
                  <p className="mt-4 font-serif text-base leading-8 text-foreground/68">
                    Share your print theme, colour palette, quantity, width, and end use. We can guide you on
                    custom printed muslin for babywear, garments, swaddles, and home textiles.
                  </p>
                </div>
                <a
                  href={`https://wa.me/919500134411?text=${encodeURIComponent(
                    "Hello! I would like to customize printed muslin fabric. Please share details about print development, MOQ, and available options."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary/90"
                >
                  Customize on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-4 pb-10 md:px-0 md:pb-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  Crushed Muslin Fabric
                </span>
                <h2 className="font-display text-4xl md:text-5xl">Crushed muslin range with editable product slots</h2>
              </div>
              <p className="max-w-xl font-serif text-sm leading-7 text-foreground/60 md:text-base">
                This section follows the same premium fabric-first structure so you can drop your crushed muslin
                products in later without redesigning the page.
              </p>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {crushedDesigns.map((design, index) => (
                <motion.article
                  key={design.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={replayViewport}
                  transition={{ delay: index * 0.05, duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
                  className="group overflow-hidden rounded-[1.75rem] border border-primary/12 bg-white/75 shadow-[0_20px_55px_rgba(129,104,86,0.08)]"
                >
                  <div className="relative aspect-[4/4.5] overflow-hidden">
                    <img
                      src={resolveAssetPath(design.image)}
                      alt={design.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/84 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary backdrop-blur-md">
                      {design.code || "Crushed"}
                    </span>
                  </div>
                  <div className="px-5 py-5">
                    <h3 className="font-display text-2xl leading-tight">{design.name}</h3>
                    <p className="mt-3 font-serif text-sm leading-7 text-foreground/65">
                      {design.note || design.story || "Crushed muslin fabric"}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: design.id + 2000,
                          name: `${design.code ? `${design.code} ` : ""}${design.name}`,
                          price: design.price ?? 0,
                          image: resolveAssetPath(design.image),
                        })
                      }
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary"
                    >
                      Add to Cart
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-10 rounded-[2rem] border border-primary/12 bg-[linear-gradient(180deg,rgba(255,251,248,0.96),rgba(245,236,229,0.92))] p-7 shadow-[0_20px_55px_rgba(129,104,86,0.08)] md:p-9"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Crushed Muslin Customization
              </span>
              <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <h3 className="font-display text-3xl leading-tight md:text-4xl">
                    Looking for a custom crushed muslin fabric range?
                  </h3>
                  <p className="mt-4 font-serif text-base leading-8 text-foreground/68">
                    Share your preferred colour story, texture direction, quantity, and end use, and we can
                    support you with custom crushed muslin development for garments and textile programs.
                  </p>
                </div>
                <a
                  href={`https://wa.me/919500134411?text=${encodeURIComponent(
                    "Hello! I would like to customize crushed muslin fabric. Please share details about colours, MOQ, and available options."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary/90"
                >
                  Customize on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-4 pb-24 md:px-0 md:pb-32">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  Muslin Garments
                </span>
                <h2 className="font-display text-4xl md:text-5xl">Garments and essentials by enquiry</h2>
              </div>
              <p className="max-w-xl font-serif text-sm leading-7 text-foreground/60 md:text-base">
                Infant wear, men’s wear, women’s wear, and baby essentials remain available, but now as direct
                enquiry-led collections instead of cart-first products.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
              {garmentProducts.map((product, index) => (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={replayViewport}
                    transition={{ delay: index * 0.08, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                    className="group overflow-hidden rounded-[1.75rem] border border-primary/12 bg-white/75 shadow-[0_24px_60px_rgba(129,104,86,0.09)]"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={resolveAssetPath(product.image)}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    </div>
                    <div className="px-5 py-5">
                      <div className="mb-3 inline-flex rounded-full bg-primary/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                        {product.category || "Garments"}
                      </div>
                      <h3 className="font-display text-2xl leading-tight">{product.name}</h3>
                      <p className="mt-3 font-serif text-sm leading-7 text-foreground/65">
                        {product.story || product.note || "Enquiry-led muslin garment collection."}
                      </p>
                      <a
                        href={`https://wa.me/919500134411?text=${encodeURIComponent(
                          `Hello! I would like to enquire about ${product.name} from The Muslin Factory. Please share more details.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary"
                      >
                        Enquire on WhatsApp
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.article>
                ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-14 flex justify-center"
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
