import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useRoute } from "wouter";
import CartDrawer from "../components/CartDrawer";
import SiteHeader from "../components/SiteHeader";
import { BLOG_POSTS } from "../data/blogPosts";
import { useCart } from "../hooks/useCart";
import { useCartCheckout } from "../hooks/useCartCheckout";

const replayViewport = { once: false, amount: 0.2 } as const;
const resolveAssetPath = (path: string) => (path.startsWith("http") ? path : `/${path.replace(/^\/?public\//, "")}`);

export default function BlogArticle() {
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
  const [, params] = useRoute("/blog/:id");
  const article = BLOG_POSTS.find((post) => String(post.id) === params?.id);

  const relatedPosts = useMemo(
    () =>
      article
        ? BLOG_POSTS.filter((post) => post.id !== article.id).slice(0, 3)
        : [],
    [article],
  );

  if (!article) {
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
        <main className="pt-32">
          <div className="container px-4 md:px-0">
            <a href="/blog" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-primary">
              <ArrowLeft className="h-4 w-4" />
              Back to blog
            </a>
            <h1 className="mt-8 font-display text-4xl md:text-6xl">Article not found</h1>
          </div>
        </main>
      </div>
    );
  }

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
        <section className="px-4 pb-10 pt-20 md:px-0 md:pb-14 md:pt-28">
          <div className="container">
            <motion.a
              href="/blog"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to blog
            </motion.a>

            <div className="mt-8 grid gap-10 md:grid-cols-[0.78fr_1.22fr] md:items-start">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-primary/12 bg-white/70 shadow-[0_24px_70px_rgba(129,104,86,0.12)] md:aspect-[4/4.8]"
              >
                <img src={resolveAssetPath(article.image)} alt={article.title} loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="pt-2"
              >
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                    {article.category}
                  </span>
                  <span className="text-sm uppercase tracking-[0.16em] text-foreground/45">{article.date}</span>
                </div>
                <h1 className="font-display text-4xl leading-[0.96] md:text-6xl">{article.title}</h1>
                <p className="mt-6 max-w-2xl font-serif text-lg leading-8 text-foreground/68">
                  {article.intro}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 md:px-0 md:pb-24">
          <div className="container grid gap-10 lg:grid-cols-[0.9fr_0.1fr_1fr]">
            <div className="space-y-8">
              {article.sections.map((section, index) => (
                <motion.article
                  key={section.heading}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={replayViewport}
                  transition={{ delay: index * 0.06, duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                  className="overflow-hidden rounded-[2rem] border border-primary/10 bg-white/72 shadow-[0_20px_55px_rgba(129,104,86,0.08)]"
                >
                  <div className="grid gap-0">
                    <div className="p-6 md:p-8">
                      <div className="aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-muted/50 shadow-[0_18px_40px_rgba(129,104,86,0.10)]">
                        <img
                          src={resolveAssetPath(section.image ?? article.image)}
                          alt={section.heading}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="px-6 pb-6 md:px-10 md:pb-10">
                      <div className="max-w-2xl">
                        <span className="inline-flex rounded-full bg-primary/8 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                          Section {String(index + 1).padStart(2, "0")}
                        </span>
                        <h2 className="mt-5 font-display text-3xl leading-[0.98] text-foreground md:text-5xl">
                          {section.heading}
                        </h2>
                        <div className="mt-6 space-y-5">
                          {section.paragraphs.map((paragraph) => (
                            <p key={paragraph} className="font-serif text-base leading-8 text-foreground/70">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="hidden lg:block" />

            <div className="space-y-8">
              <motion.aside
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={replayViewport}
                transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                className="rounded-[2rem] border border-primary/10 bg-[linear-gradient(180deg,rgba(255,251,248,0.96),rgba(245,236,229,0.94))] p-7 shadow-[0_20px_55px_rgba(129,104,86,0.08)]"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Article note</span>
                <h3 className="mt-4 font-display text-3xl leading-tight">Muslin knowledge, shaped into a calmer reading view</h3>
                <p className="mt-4 font-serif text-base leading-8 text-foreground/68">
                  This article layout is designed to feel more editorial, with image-led sections and breathing space inspired by your reference flow.
                </p>
                <a
                  href="/#consultation"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary"
                >
                  Enquire about this category
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.aside>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={replayViewport}
                transition={{ delay: 0.08, duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                className="rounded-[2rem] border border-primary/10 bg-white/72 p-7 shadow-[0_20px_55px_rgba(129,104,86,0.08)]"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Related reads</span>
                <div className="mt-6 space-y-5">
                  {relatedPosts.map((post) => (
                    <a key={post.id} href={`/blog/${post.id}`} className="group flex gap-4">
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[1.2rem]">
                        <img src={resolveAssetPath(post.image)} alt={post.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-foreground/45">{post.date}</p>
                        <h4 className="mt-2 font-display text-2xl leading-tight transition-colors group-hover:text-primary">
                          {post.title}
                        </h4>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
