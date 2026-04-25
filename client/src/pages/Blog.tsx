import { motion } from "framer-motion";
import { ArrowRight, Minus, Plus, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import CartDrawer from "../components/CartDrawer";
import SiteHeader from "../components/SiteHeader";
import { BLOG_FAQS, BLOG_POSTS, BLOG_TAGS } from "../data/blogPosts";
import { useCart } from "../hooks/useCart";
import { useCartCheckout } from "../hooks/useCartCheckout";

const replayViewport = { once: false, amount: 0.2 } as const;
const resolveAssetPath = (path: string) => (path.startsWith("http") ? path : `/${path.replace(/^\/?public\//, "")}`);

export default function Blog() {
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
  const categories = useMemo(
    () => ["All Articles", ...Array.from(new Set(BLOG_POSTS.map((post) => post.category)))],
    [],
  );
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [openFaq, setOpenFaq] = useState<number | null>(BLOG_FAQS[0]?.id ?? null);

  const filteredPosts =
    activeCategory === "All Articles"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <div className="min-h-screen bg-background text-foreground texture-linen">
      <SiteHeader currentPage="blog" cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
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
            <div className="absolute left-[8%] top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-[12%] h-56 w-56 rounded-full bg-secondary/20 blur-3xl" />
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
                Muslin Journal
              </span>
              <h1 className="font-display text-5xl leading-none md:text-7xl">
                Stories, guides, and fabric notes for everyday muslin living
              </h1>
              <p className="mx-auto mt-6 max-w-2xl font-serif text-base text-foreground/70 md:text-lg">
                Explore the full article collection, from skin-safe care and baby essentials to fashion,
                breathability, and interiors.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ delay: 0.08, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              className="mx-auto mt-10 max-w-6xl"
            >
              <div className="rounded-[2rem] border border-primary/10 bg-white/55 p-5 shadow-[0_18px_50px_rgba(129,104,86,0.08)] backdrop-blur-xl md:p-7">
                <span className="mb-4 block text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Blog Tags
                </span>
                <div className="flex flex-wrap justify-center gap-2.5">
                  {BLOG_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-primary/12 bg-background/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {featuredPost && (
          <section className="px-4 pb-10 md:px-0 md:pb-16">
            <div className="container">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={replayViewport}
                transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                className="mb-10 flex flex-wrap justify-center gap-3"
              >
                {categories.map((category) => {
                  const isActive = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-full border px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                        isActive
                          ? "border-primary bg-primary text-background shadow-[0_12px_30px_rgba(116,84,63,0.2)]"
                          : "border-primary/15 bg-white/70 text-foreground/65 hover:border-primary/35 hover:text-primary"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </motion.div>

              <motion.article
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={replayViewport}
                transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
                className="grid overflow-hidden rounded-[2rem] border border-primary/12 bg-white/75 shadow-[0_26px_70px_rgba(129,104,86,0.12)] backdrop-blur-xl md:grid-cols-[1.15fr_0.85fr]"
              >
                <div className="relative min-h-[320px] overflow-hidden md:min-h-[420px]">
                  <img
                    src={resolveAssetPath(featuredPost.image)}
                    alt={featuredPost.title}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
                </div>

                <div className="flex flex-col justify-center px-6 py-8 md:px-10 md:py-12">
                  <span className="mb-4 inline-flex w-fit rounded-full bg-primary/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                    {featuredPost.category}
                  </span>
                  <span className="mb-4 text-sm uppercase tracking-[0.16em] text-foreground/45">
                    {featuredPost.date}
                  </span>
                  <h2 className="font-display text-3xl leading-tight md:text-5xl">{featuredPost.title}</h2>
                  <p className="mt-5 font-serif text-base leading-8 text-foreground/70 md:text-lg">
                    {featuredPost.excerpt}
                  </p>
                  <a
                    href={`/blog/${featuredPost.id}`}
                    className="mt-8 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary"
                  >
                    Read featured article
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            </div>
          </section>
        )}

        <section id="articles" className="px-4 pb-24 md:px-0 md:pb-32 scroll-mt-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  All Articles
                </span>
                <h2 className="font-display text-4xl md:text-5xl">Browse the full collection</h2>
              </div>
              <p className="max-w-xl font-serif text-sm leading-7 text-foreground/60 md:text-base">
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {remainingPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={replayViewport}
                  transition={{ delay: index * 0.08, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  className="group overflow-hidden rounded-[1.75rem] border border-primary/12 bg-white/75 shadow-[0_24px_60px_rgba(129,104,86,0.09)] backdrop-blur-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={resolveAssetPath(post.image)}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                  </div>

                  <div className="px-6 py-6">
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-primary/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                        {post.category}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-foreground/45">
                        {post.date}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl leading-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                      {post.title}
                    </h3>
                    <p className="mt-4 font-serif text-sm leading-7 text-foreground/65">{post.excerpt}</p>
                    <a
                      href={`/blog/${post.id}`}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary"
                    >
                      Read More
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

        <section className="px-4 pb-16 md:px-0 md:pb-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="mb-10 text-center"
            >
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
                FAQ
              </span>
              <h2 className="font-display text-4xl md:text-5xl">Frequently asked questions</h2>
            </motion.div>

            <div className="mx-auto max-w-4xl space-y-4">
              {BLOG_FAQS.map((faq, index) => {
                const isOpen = openFaq === faq.id;

                return (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={replayViewport}
                    transition={{ delay: index * 0.08, duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden rounded-[1.5rem] border border-primary/12 bg-white/75 shadow-[0_18px_45px_rgba(129,104,86,0.08)] backdrop-blur-xl"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-2xl leading-tight text-foreground md:text-[2rem]">
                        {faq.question}
                      </span>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/12 bg-primary/6 text-primary">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6">
                        <p className="max-w-3xl font-serif text-base leading-8 text-foreground/68">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 md:px-0 md:pb-28">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="grid overflow-hidden rounded-[2rem] border border-primary/12 bg-[linear-gradient(180deg,rgba(255,250,246,0.96),rgba(244,235,228,0.94))] shadow-[0_24px_70px_rgba(129,104,86,0.1)] md:grid-cols-[0.95fr_1.05fr]"
            >
              <div className="relative min-h-[280px] overflow-hidden">
                <img src={resolveAssetPath("public/asera.webp")} alt="Consult with our experts" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/18 via-transparent to-transparent" />
              </div>

              <div className="px-6 py-8 md:px-10 md:py-12">
                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  Consult with our experts
                </span>
                <h2 className="font-display text-4xl leading-tight md:text-5xl">
                  Need help choosing the right muslin product?
                </h2>
                <p className="mt-5 max-w-2xl font-serif text-base leading-8 text-foreground/68">
                  Speak with our team for product guidance, fabric suggestions, custom development, or bulk
                  order support across garments, printed muslin, and crushed muslin collections.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="https://wa.me/919500134411"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary/90"
                  >
                    Chat on WhatsApp
                    <MessageCircle className="h-4 w-4" />
                  </a>
                  <a
                    href="/#consultation"
                    className="inline-flex items-center gap-2 rounded-full border border-primary/18 bg-white/70 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Send an Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
