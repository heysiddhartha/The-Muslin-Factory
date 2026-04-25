import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { ArrowRight, Heart, Instagram, Twitter, Facebook, MapPin, Building, Phone, MessageCircle, Mail, Baby, Shirt, Home as HomeIcon, Leaf, Palette, Sparkles, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import CartDrawer from "../components/CartDrawer";
import SiteHeader from "../components/SiteHeader";
import { BLOG_POSTS } from "../data/blogPosts";
import { COLLECTION_FAMILIES, COLLECTION_PRODUCTS } from "../data/collectionData";
import { useCart } from "../hooks/useCart";
import { useCartCheckout } from "../hooks/useCartCheckout";

const ICON_BASE = "https://muslinfactory.com/wp-content/uploads/2024/10";

const HERO_SHOWCASE = {
  slideIntervalMs: 4500,
  slides: [
    {
      id: 1,
      title: "Breathable Muslin",
      subtitle: "Layered softness for apparel, swaddles, and elevated essentials.",
      badge: "Signature Feel",
      image: "public/muslin10.jpg",
    },
    {
      id: 2,
      title: "Printed Collections",
      subtitle: "Fresh patterns and expressive finishes for modern product lines.",
      badge: "Custom Ready",
      image: "public/printed1.jpg",
    },
    {
      id: 3,
      title: "Infant Essentials",
      subtitle: "Gentle textures designed for delicate skin and everyday comfort.",
      badge: "Skin Friendly",
      image: "public/infant1.jpg",
    },
    {
      id: 4,
      title: "Fashion Fabrics",
      subtitle: "Soft drape and breathable structure in every carefully finished metre.",
      badge: "Ready Stock",
      image: "public/fashion.jpg",
    },
  ],
};

const BENEFIT_SHOWCASE = {
  slideIntervalMs: 4200,
  cards: [
    {
      id: 1,
      title: "Infant & Kids Essentials",
      description:
        "Muslin feels exceptionally soft on delicate skin, making it ideal for swaddles, jablas, bibs, blankets, and gentle everyday babywear.",
      accent: "Soft on skin",
      icon: Baby,
    },
    {
      id: 2,
      title: "Women's Fashion",
      description:
        "Its airy drape and breathable texture make muslin a beautiful base for dresses, coordinates, overlays, and elegant warm-weather silhouettes.",
      accent: "Lightweight elegance",
      icon: Sparkles,
    },
    {
      id: 3,
      title: "Men's Fashion",
      description:
        "For men's fashion, muslin offers relaxed structure, comfort, and versatility across shirts, kurtas, resort wear, and summer layering pieces.",
      accent: "Breathable tailoring",
      icon: Shirt,
    },
    {
      id: 4,
      title: "Home Textiles",
      description:
        "From dohars to soft furnishing accents, muslin brings texture, breathability, and an understated premium touch into living spaces.",
      accent: "Home comfort",
      icon: HomeIcon,
    },
    {
      id: 5,
      title: "Home Furnishing",
      description:
        "Muslin adapts beautifully into dohars, blankets, layered bedding, and decor-led textiles that bring softness and a more personal finish to every room.",
      accent: "Cozy interiors",
      icon: HomeIcon,
    },
    {
      id: 6,
      title: "Natural & Skin Friendly",
      description:
        "The gentle weave supports airflow, feels less harsh against the body, and suits collections designed around comfort-conscious materials.",
      accent: "Gentle everyday use",
      icon: Leaf,
    },
    {
      id: 7,
      title: "Custom Print & Color Base",
      description:
        "Muslin adapts beautifully to dyeing, printing, and finishing, making it a strong fabric base for brands building custom product lines.",
      accent: "Customization ready",
      icon: Palette,
    },
    {
      id: 8,
      title: "Decorative & Other Uses",
      description:
        "Beyond apparel and home basics, muslin works well for gift wraps, festive decor, craft applications, styling layers, and other creative functional uses.",
      accent: "Creative versatility",
      icon: Sparkles,
    },
  ],
};

const PROCESS_STEP_COUNT = 7;

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const processSectionRef = useRef<HTMLElement>(null);
  const replayViewport = { once: false, amount: 0.2 } as const;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const isProcessInView = useInView(processSectionRef, { once: false, amount: 0.25 });

  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const [wishlist, setWishlist] = useState<number[]>([]);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [activeBenefitSlide, setActiveBenefitSlide] = useState(0);
  const [visibleProcessSteps, setVisibleProcessSteps] = useState(0);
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

  const toggleWishlist = (productId: number) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  useEffect(() => {
    if (HERO_SHOWCASE.slides.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % HERO_SHOWCASE.slides.length);
    }, HERO_SHOWCASE.slideIntervalMs);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (BENEFIT_SHOWCASE.cards.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveBenefitSlide((current) => (current + 1) % BENEFIT_SHOWCASE.cards.length);
    }, BENEFIT_SHOWCASE.slideIntervalMs);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isProcessInView) {
      setVisibleProcessSteps(0);
      return;
    }

    setVisibleProcessSteps(1);

    const interval = window.setInterval(() => {
      setVisibleProcessSteps((current) => {
        if (current >= PROCESS_STEP_COUNT) {
          window.clearInterval(interval);
          return current;
        }

        return current + 1;
      });
    }, 280);

    return () => window.clearInterval(interval);
  }, [isProcessInView]);

  return (
    <div ref={containerRef} className="bg-background text-foreground selection:bg-primary selection:text-white">
      <SiteHeader currentPage="home" cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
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

      {/* Hero Section */}
      <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
        {HERO_SHOWCASE.slides.map((slide, index) => (
          <motion.div
            key={slide.id}
            style={{ scale }}
            initial={false}
            animate={{ opacity: index === activeHeroSlide ? 1 : 0 }}
            transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-0 z-0"
          >
            <img
              src={slide.image}
              alt={slide.title}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>
        ))}
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(34,26,23,0.16)_0%,rgba(248,241,235,0.5)_22%,rgba(245,236,228,0.76)_56%,rgba(248,243,237,0.95)_100%)]" />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.72),transparent_28%),radial-gradient(circle_at_18%_24%,rgba(168,185,161,0.16),transparent_22%),radial-gradient(circle_at_82%_18%,rgba(216,163,177,0.18),transparent_24%)]" />
        <div className="absolute inset-0 z-[1] pointer-events-none texture-grain" />
        <div className="absolute left-[8%] top-24 z-[1] h-40 w-40 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-14 right-[10%] z-[1] h-44 w-44 rounded-full bg-warm-gold/8 blur-3xl" />

        <div className="relative z-10 w-full px-4">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="mx-auto max-w-5xl text-center"
            >
              <span className="mb-5 inline-flex rounded-full border border-primary/15 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary backdrop-blur-sm">
                House of Muslin Cotton
              </span>
              <h1 className="font-display text-5xl leading-[0.92] uppercase tracking-tight text-foreground md:text-7xl lg:text-8xl">
                The Muslin <br /><span className="text-primary">Factory</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl font-serif text-lg italic text-foreground/70 md:text-2xl">
                Reputed manufacturer for all your muslin fabric and garment needs, with a calmer cinematic hero inspired by flowing fabric in motion.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
              className="mx-auto mt-10 max-w-3xl rounded-[2rem] border border-white/55 bg-white/42 px-6 py-6 text-center shadow-[0_20px_50px_rgba(93,60,39,0.1)] backdrop-blur-md md:mt-14 md:px-10 md:py-8"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                {HERO_SHOWCASE.slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveHeroSlide(index)}
                  className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                    index === activeHeroSlide
                      ? "border-primary bg-primary text-white shadow-[0_10px_25px_rgba(130,86,58,0.18)]"
                      : "border-white/70 bg-white/66 text-foreground/65 hover:border-primary/25 hover:text-primary"
                  }`}
                >
                  {slide.badge}
                </button>
                ))}
              </div>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-foreground/60 md:text-base">
                Welcome to The Muslin Factory| The House of Muslin Cotton.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="/collection"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-[0_12px_28px_rgba(130,86,58,0.18)] transition hover:bg-primary/90"
                >
                  Explore Collection <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/about"
                  className="inline-flex items-center rounded-full border border-primary/15 bg-white/70 px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-foreground transition hover:text-primary"
                >
                  Discover Our Story
                </a>
              </div>
            </motion.div>
          </div>
        </div>

      </section>

      {/* About Us Section */}
      <section id="about" className="scroll-mt-28 py-20 md:py-32 px-4 md:px-0 bg-muted/30 texture-linen">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={replayViewport} transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-4 block">About Us</span>
              <div className="relative">
                <span className="absolute -left-6 -top-4 text-6xl font-serif text-warm-gold/20 leading-none select-none">"</span>
                <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6 text-foreground">
                  What is a <span className="italic">Muslin Fabric?</span>
                </h2>
              </div>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed mb-6 font-serif">
                Muslin Cotton is a versatile and enduring fabric celebrated for its distinctive breathable weave and exceptional durability. Dating back to the 13th century, as highlighted by Marco Polo in his renowned writings, muslin has been valued for its luxurious and refined qualities.
              </p>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed mb-8 font-serif">
                Crafted with a plain weave technique, muslin cotton features a straightforward yet effective pattern where weft threads interlace with warp threads. This construction results in a lightweight, breathable fabric ideal for layering. Muslin varies from a soft, fine texture to a more open, gauze-like weave, depending on its specific construction, and is available in multiple layers or gauze.
              </p>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed mb-8 font-serif">
                Perfect for a range of uses from delicate garments to practical home textiles, muslin cotton combines classic elegance with functionality. Explore the timeless charm and versatility of muslin cotton for your next project or wardrobe addition today. Buy Cotton Muslin Fabrics Online from our website by contacting us!
              </p>
              <motion.a whileHover={{ x: 5 }} href="/about" className="group flex items-center gap-3 text-sm uppercase tracking-[0.15em] font-bold border-b-2 border-foreground pb-2 hover:border-primary transition-all">
                Learn Our Story <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </motion.a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={replayViewport}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative aspect-square"
            >
              <motion.div
                animate={{ y: [0, -14, 0], x: [0, 10, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-10 h-32 w-32 rounded-full bg-secondary/25 blur-3xl"
              />
              <motion.div
                animate={{ y: [0, 16, 0], x: [0, -10, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="absolute -right-4 bottom-8 h-36 w-36 rounded-full bg-accent/20 blur-3xl"
              />
              <motion.div
                whileHover={{ y: -10, rotate: 1.5 }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative z-10 h-full overflow-hidden rounded-3xl border border-warm-gold/15 shadow-warm-lg"
              >
                <motion.img
                  src="public/about.jpg"
                  alt="Craftsmanship"
                  loading="lazy"
                  decoding="async"
                  animate={{ scale: [1, 1.045, 1] }}
                  transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(141,110,99,0.02)_0%,rgba(141,110,99,0.18)_100%)] mix-blend-multiply" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_32%)]" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Deal With */}
      <section className="py-20 md:py-32 px-4 md:px-0 bg-muted/20">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={replayViewport} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }} className="mb-16 md:mb-24 text-center">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-4 block">Our Expertise</span>
            <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight">What We Deal With</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...COLLECTION_FAMILIES].reverse().map((card, index) => (
              <motion.a
                href="/collection"
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={replayViewport}
                transition={{ delay: index * 0.2, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer will-change-transform border border-transparent hover:border-warm-gold/25 transition-all duration-500"
                style={{ isolation: "isolate" }}
              >
                <img src={card.coverImage} alt={card.title} loading="lazy" decoding="async" className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-opacity duration-500" />
                <div className="absolute inset-0 shadow-[inset_0_-4px_20px_rgba(0,0,0,0.15)] opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="absolute bottom-0 left-0 w-full p-7 text-white">
                  <div className="flex items-center gap-3 mb-1">
                    <img src={card.icon} alt="" className="w-8 h-8 object-contain opacity-80" />
                    <h3 className="text-2xl font-display">{card.title}</h3>
                  </div>
                  <p className="text-sm uppercase tracking-[0.15em] opacity-0 group-hover:opacity-80 transition-opacity duration-500">Check Our Range</p>
                  <a
                    href={`https://wa.me/919500134411?text=${encodeURIComponent(
                      `Hello! I would like to enquire about ${card.title} from The Muslin Factory. Please share more details.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/12 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-primary"
                  >
                    Enquire on WhatsApp
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      

      {/* Muslin Process Section */}
      <section ref={processSectionRef} className="relative overflow-hidden bg-[linear-gradient(180deg,#f5efe7_0%,#efe4d8_45%,#f8f4ee_100%)] py-20 md:py-32 px-4 md:px-0 texture-linen">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-16 right-[8%] h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-[4%] h-48 w-48 rounded-full bg-warm-gold/10 blur-3xl" />
        </div>

        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={replayViewport}
            className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-3xl">
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.22em] text-primary">Crafting Process</span>
              <h2 className="font-display text-4xl md:text-6xl leading-[0.95] text-foreground">
                The Making of the Fabric<br />
                <span className="italic text-primary">with Muslin Factory</span>
              </h2>
            </div>
            <p className="max-w-md text-sm md:text-base leading-relaxed text-foreground/65">
            </p>
          </motion.div>

          {(() => {
            const PROCESS_STEPS = [
              {
                title: "Raw picked cotton",
                description: "Fresh cotton fibres are selected to set the base for softness, breathability, and a lighter hand-feel.",
                icon: `${ICON_BASE}/fabric_icon1.png`,
                span: "md:col-span-4",
                tone: "accent",
              },
              {
                title: "Cleaning and ginning",
                description: "The cotton is cleaned and separated carefully so the fibre quality stays consistent before spinning begins.",
                icon: `${ICON_BASE}/fabric_icon2.png`,
                span: "md:col-span-4 md:translate-y-5",
              },
              {
                title: "Spinning",
                description: "Fine yarns are spun to create the balance of strength and delicacy muslin is known for.",
                icon: `${ICON_BASE}/fabric_icon3.png`,
                span: "md:col-span-4 md:-translate-y-2",
              },
              {
                title: "Weaving",
                description: "Yarns are woven into airy constructions suited for garments, swaddles, and premium home textiles.",
                icon: `${ICON_BASE}/fabric_icon4.png`,
                span: "md:col-span-5",
              },
              {
                title: "Mercerizing, rinsing, and washing",
                description: "Treatment and washing improve absorbency, texture, and finishing consistency across the fabric.",
                icon: `${ICON_BASE}/fabric_icon5.png`,
                span: "md:col-span-7 md:translate-y-6",
              },
              {
                title: "Dyeing and printing",
                description: "Patterns, shades, and custom developments are built here to match collections and buyer needs.",
                icon: `${ICON_BASE}/fabric_icon6.png`,
                span: "md:col-span-4 md:-translate-y-2",
              },
              {
                title: "Final soft-finish wash",
                description: "A last premium wash delivers the signature softness and polished touch that defines the finished muslin.",
                icon: `${ICON_BASE}/fabric_icon7.png`,
                span: "md:col-span-8",
                tone: "final",
              },
            ];

            return (
              <div className="grid gap-6 lg:grid-cols-[0.9fr,1.35fr] lg:items-start">
                <motion.article
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                  viewport={replayViewport}
                  className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(180deg,rgba(255,252,247,0.92),rgba(245,233,219,0.95))] p-7 md:p-9 shadow-[0_24px_80px_rgba(110,73,40,0.12)]"
                >
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
                  <span className="relative inline-flex rounded-full border border-primary/15 bg-white/75 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                    Crafted with precision
                  </span>
                  <h3 className="relative mt-5 font-display text-3xl md:text-5xl leading-[0.94] text-foreground">
                    Every metre passes through a thoughtful textile ritual before it enters a collection.
                  </h3>
                  <p className="relative mt-5 max-w-md text-sm md:text-base leading-relaxed text-foreground/65">
                    From fibre preparation to the final finishing wash, each step protects the fabric's softness, drape, and premium quality so the result feels as considered as it looks.
                  </p>
                </motion.article>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-fr">
                  {PROCESS_STEPS.map((step, index) => {
                    const hasNextStep = index < PROCESS_STEPS.length - 1;
                    const cardClassName =
                      step.tone === "accent"
                        ? "border-transparent bg-[linear-gradient(145deg,#3d2b25_0%,#925038_100%)] text-white shadow-[0_24px_80px_rgba(95,54,33,0.22)]"
                        : step.tone === "final"
                          ? "border-white/70 bg-[linear-gradient(180deg,rgba(242,210,183,0.42),rgba(255,252,247,0.96))] shadow-[0_24px_80px_rgba(110,73,40,0.14)]"
                          : "border-white/65 bg-[linear-gradient(180deg,rgba(255,253,250,0.95),rgba(255,247,238,0.9))] shadow-[0_20px_70px_rgba(110,73,40,0.1)]";

                    const badgeClassName =
                      step.tone === "accent"
                        ? "border-white/15 bg-white/10 text-white"
                        : "border-primary/15 bg-primary/10 text-primary";

                    const bodyClassName = step.tone === "accent" ? "text-white/75" : "text-foreground/65";

                    return (
                      <motion.article
                        key={step.title}
                        initial={false}
                        animate={{
                          opacity: visibleProcessSteps > index ? 1 : 0,
                          y: visibleProcessSteps > index ? 0 : 80,
                          scale: visibleProcessSteps > index ? 1 : 0.86,
                          rotate: visibleProcessSteps > index ? 0 : index % 2 === 0 ? -6 : 6,
                          filter: visibleProcessSteps > index ? "blur(0px)" : "blur(10px)",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 110,
                          damping: 16,
                          mass: 0.9,
                        }}
                        whileHover={{ y: -6 }}
                        className={`group relative overflow-visible rounded-[1.75rem] transition-transform duration-300 ${step.span}`}
                      >
                        <div className={`relative overflow-hidden rounded-[1.75rem] border p-6 ${cardClassName}`}>
                          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),transparent_42%)] opacity-80" />
                          <div className="relative flex items-start justify-between gap-4">
                            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full border text-sm font-semibold ${badgeClassName}`}>
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/70 p-3 shadow-[0_10px_30px_rgba(120,82,52,0.12)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                              <img src={step.icon} alt={step.title} className="h-10 w-10 object-contain" />
                            </div>
                          </div>
                          <h3 className="relative mt-8 max-w-[16rem] font-display text-2xl md:text-[2rem] leading-[0.95]">
                            {step.title}
                          </h3>
                          <p className={`relative mt-4 max-w-md text-sm leading-relaxed ${bodyClassName}`}>
                            {step.description}
                          </p>
                        </div>
                        {hasNextStep && (
                          <>
                            <div className="absolute -right-8 top-1/2 z-20 hidden -translate-y-1/2 md:flex">
                              <svg width="46" height="16" viewBox="0 0 46 16" className="text-primary/55 drop-shadow-[0_4px_10px_rgba(116,84,61,0.12)]">
                                <path
                                  d="M1 8 H33"
                                  stroke="currentColor"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeDasharray="5 4"
                                />
                                <path
                                  d="M30 3 L39 8 L30 13"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                            <div className="absolute -bottom-8 left-1/2 z-20 flex -translate-x-1/2 md:hidden">
                              <svg width="16" height="46" viewBox="0 0 16 46" className="text-primary/55 drop-shadow-[0_4px_10px_rgba(116,84,61,0.12)]">
                                <path
                                  d="M8 1 V33"
                                  stroke="currentColor"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeDasharray="5 4"
                                />
                                <path
                                  d="M3 30 L8 39 L13 30"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          </>
                        )}
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#faf4ef_0%,#f4ebe4_100%)] px-4 py-20 md:px-0 md:py-32">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-16 top-20 h-72 w-72 rounded-full border-[20px] border-warm-gold/12" />
          <div className="absolute right-[8%] top-16 h-48 w-48 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute bottom-8 left-[12%] h-40 w-40 rounded-full bg-accent/14 blur-3xl" />
        </div>

        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={replayViewport}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-14 text-center md:mb-20"
          >
            <div className="mb-5 flex items-center justify-center gap-4 text-primary/35">
              <span className="h-px w-16 bg-current md:w-28" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Benefits</span>
              <span className="h-px w-16 bg-current md:w-28" />
            </div>
            <h2 className="font-display text-4xl leading-[0.96] text-foreground md:text-6xl">
              Why Muslin Feels So <span className="italic text-primary">Naturally Versatile</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-foreground/65 md:text-base">
              Inspired by your reference, but rebuilt as a softer, more premium carousel that automatically shifts through the most loved uses of muslin fabric.
            </p>
          </motion.div>

          <div className="relative mx-auto max-w-6xl">
            <div className="relative h-[560px] md:h-[520px]">
              {BENEFIT_SHOWCASE.cards.map((card, index) => {
                const total = BENEFIT_SHOWCASE.cards.length;
                const offset = (index - activeBenefitSlide + total) % total;
                const Icon = card.icon;

                const positionClassName =
                  offset === 0
                    ? "left-1/2 top-1/2 z-30 w-[min(86vw,420px)] -translate-x-1/2 -translate-y-1/2 md:w-[430px]"
                    : offset === 1
                      ? "right-0 top-[16%] z-20 w-[250px] rotate-[5deg] md:w-[290px]"
                      : offset === total - 1
                        ? "left-0 bottom-[10%] z-20 w-[250px] -rotate-[5deg] md:w-[290px]"
                        : "left-1/2 top-1/2 z-10 w-[180px] -translate-x-1/2 -translate-y-1/2 opacity-0";

                const animateState =
                  offset === 0
                    ? { opacity: 1, scale: 1, y: 0 }
                    : offset === 1 || offset === total - 1
                      ? { opacity: 0.72, scale: 0.92, y: 0 }
                      : { opacity: 0, scale: 0.82, y: 24 };

                return (
                  <motion.article
                    key={card.id}
                    initial={false}
                    animate={animateState}
                    transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
                    className={`absolute ${positionClassName}`}
                  >
                    <div className="relative overflow-hidden rounded-[2rem] border border-[#d8c8bb] bg-[linear-gradient(180deg,rgba(255,250,246,0.98),rgba(248,241,234,0.96))] px-6 pb-8 pt-8 text-center shadow-[0_24px_70px_rgba(116,84,61,0.12)] md:px-8 md:pt-9">
                      <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[5px] border-[#f6ece5] bg-primary shadow-[0_12px_30px_rgba(116,84,61,0.18)] md:h-24 md:w-24">
                        <Icon className="h-8 w-8 text-primary-foreground md:h-10 md:w-10" strokeWidth={1.75} />
                      </div>
                      <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(168,185,161,0.14),transparent_60%)]" />
                      <span className="relative inline-flex rounded-full border border-primary/10 bg-primary/6 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                        {card.accent}
                      </span>
                      <h3 className={`relative mt-6 font-display leading-[1.02] text-foreground ${offset === 0 ? "text-3xl md:text-[2.4rem]" : "text-2xl"}`}>
                        {card.title}
                      </h3>
                      <p className={`relative mx-auto mt-5 max-w-[28rem] leading-relaxed text-foreground/68 ${offset === 0 ? "text-sm md:text-base" : "text-sm"}`}>
                        {card.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {BENEFIT_SHOWCASE.cards.map((card, index) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveBenefitSlide(index)}
                  className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                    index === activeBenefitSlide
                      ? "border-primary bg-primary text-white shadow-[0_12px_25px_rgba(116,84,61,0.18)]"
                      : "border-white/70 bg-white/70 text-foreground/55 backdrop-blur-sm hover:border-primary/20 hover:text-primary"
                  }`}
                >
                  {card.title}
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Auto Sliding Highlights */}
      <section className="py-16 md:py-24 bg-muted/25 overflow-hidden">
        <div className="container overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="flex gap-6 w-max"
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-6">
                {[
                  { title: "100%", subtitle: "Cotton Muslin", bg: `${ICON_BASE}/cotton_img1.png` },
                  { title: "Ultra Soft", subtitle: "On Skin", bg: `${ICON_BASE}/cotton_img2.png` },
                  { title: "Ready Stock", subtitle: "in Multiple Colours & Prints", bg: `${ICON_BASE}/cotton_img3.png` },
                  { title: "Delivering", subtitle: "Globally", bg: `${ICON_BASE}/cotton_img4.png` },
                  { title: "100%", subtitle: "Azo Free Dyes", bg: `${ICON_BASE}/cotton_img5.png` },
                ].map((card, j) => (
                  <div key={`${i}-${j}`} className="min-w-[300px] md:min-w-[450px] h-auto relative rounded-2xl overflow-hidden border border-warm-gold/10 shadow-warm">
                    <img src={card.bg} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex flex-col justify-center px-8 text-white">
                      <h3 className="text-3xl md:text-4xl font-display">{card.title}</h3>
                      <p className="text-lg font-display opacity-80">{card.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="scroll-mt-28 py-20 md:py-32 px-4 md:px-0 texture-linen">
        <div className="container">
          <div className="mb-16 md:mb-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={replayViewport} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-4 block">The Products We Deal With</span>
              <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight text-foreground">Premium Muslin <br /> Selections</h2>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {COLLECTION_PRODUCTS.map((product, index) => {
              const productIcon =
                product.category === "Infant Wear" || product.category === "Swaddles & Blankets"
                  ? Baby
                  : product.category === "Men's Wear"
                    ? Shirt
                    : product.category === "Women's Wear"
                      ? Sparkles
                      : product.familySlug === "printed"
                        ? Palette
                        : Leaf;

              const ProductIcon = productIcon;

              return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={replayViewport}
                transition={{ delay: index * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                animate={{ y: [0, -8, 0] }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,250,246,0.96),rgba(246,238,232,0.94))] p-3 shadow-[0_20px_55px_rgba(116,84,61,0.08)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-primary/20" style={{ isolation: "isolate" }}>
                  <div className="relative aspect-[4/4.8] overflow-hidden rounded-[1.5rem] bg-muted">
                    <motion.div
                      animate={{ y: [0, -18, 0], x: [0, 12, 0], scale: [1, 1.08, 1] }}
                      transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -left-8 top-8 z-10 h-24 w-24 rounded-full bg-secondary/25 blur-3xl"
                    />
                    <motion.div
                      animate={{ y: [0, 20, 0], x: [0, -12, 0], scale: [1, 1.1, 1] }}
                      transition={{ duration: 7 + index, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                      className="absolute -right-6 bottom-8 z-10 h-28 w-28 rounded-full bg-accent/22 blur-3xl"
                    />
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      animate={{
                        scale: [1, 1.08, 1],
                        x: [0, index % 2 === 0 ? 10 : -10, 0],
                        y: [0, index % 2 === 0 ? -10 : 10, 0],
                      }}
                      transition={{ duration: 7 + index, repeat: Infinity, ease: "easeInOut" }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(53,37,31,0.08)_54%,rgba(53,37,31,0.62)_100%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.24),transparent_34%)]" />
                    <div className="absolute left-4 top-4 inline-flex rounded-full border border-white/20 bg-white/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                      {product.category}
                    </div>
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button whileHover={{ scale: 1.05, y: -1 }} onClick={() => toggleWishlist(product.id)} className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-primary hover:text-white transition-all shadow-warm">
                      <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? "fill-current" : ""}`} />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.05, y: -1 }} onClick={() => addToCart(product)} className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-primary hover:text-white transition-all shadow-warm">
                      <ShoppingBag className="w-4 h-4" />
                    </motion.button>
                  </div>
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="text-xs font-serif italic leading-relaxed text-white/82 line-clamp-2">{product.story}</p>
                    </div>
                  </div>
                  </div>
                <div className="mt-4 flex items-start justify-between gap-4 px-2 pb-2">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <ProductIcon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl leading-none tracking-tight group-hover:text-primary transition-colors text-foreground">{product.name}</h3>
                      <p className="mt-2 text-xs uppercase tracking-[0.16em] text-foreground/42">{product.category}</p>
                    </div>
                  </div>
                </div>
                <div className="px-2 pb-2">
                  <a
                    href={`https://wa.me/919500134411?text=${encodeURIComponent(
                      `Hello! I would like to enquire about ${product.name} from The Muslin Factory. Please share more details.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
                  >
                    Enquire on WhatsApp
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            )})}
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }} viewport={replayViewport} className="flex justify-center mt-16">
            <a href="/collection" className="relative px-10 py-3 border border-foreground rounded-full text-sm uppercase tracking-[0.15em] font-semibold overflow-hidden group">
              <span className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></span>
              <span className="relative z-10 text-foreground group-hover:text-background transition-colors duration-300">Explore Our Range</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 md:py-32 px-4 md:px-0 bg-muted/30 texture-linen">
        <div className="container">
          <div className="mb-16 md:mb-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={replayViewport} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-4 block">Benefits</span>
              <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight text-foreground">Muslin Fabric  <br /> </h2>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={replayViewport} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }} className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-4 bg-muted shadow-warm">
                <img src={BLOG_POSTS[0].image} alt={BLOG_POSTS[0].title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
              </div>
              <span className="inline-block text-[11px] uppercase tracking-[0.15em] text-primary bg-primary/8 rounded-full px-3 py-1 mb-3">{BLOG_POSTS[0].date}</span>
              <h3 className="font-display text-2xl md:text-3xl mb-3 group-hover:text-primary transition-colors text-foreground">{BLOG_POSTS[0].title}</h3>
              <p className="text-sm text-foreground/60 font-serif line-clamp-3">{BLOG_POSTS[0].excerpt}</p>
            </motion.div>

            <div className="flex flex-col gap-6">
              {BLOG_POSTS.slice(1, 4).map((post, index) => (
                <motion.div key={post.id} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={replayViewport} transition={{ delay: index * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }} className="group cursor-pointer flex gap-4">
                  <div className="relative w-28 h-28 shrink-0 overflow-hidden rounded-xl bg-muted shadow-warm">
                    <img src={post.image} alt={post.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[11px] uppercase tracking-[0.15em] text-primary bg-primary/8 rounded-full px-2.5 py-0.5 mb-1.5">{post.date}</span>
                    <h3 className="font-display text-base md:text-lg mb-1 group-hover:text-primary transition-colors text-foreground line-clamp-2">{post.title}</h3>
                    <p className="text-xs text-foreground/60 font-serif line-clamp-2">{post.excerpt}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={replayViewport} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }} className="flex justify-center">
            <a href="/blog" className="relative px-10 py-3 border border-foreground rounded-full text-sm uppercase tracking-[0.15em] font-semibold overflow-hidden group">
              <span className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></span>
              <span className="relative z-10 text-foreground group-hover:text-background transition-colors duration-300">View All Articles</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Muslin Factory */}
      <section className="py-20 md:py-32 px-4 md:px-0 bg-muted/20 relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, var(--primary) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="container relative">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }} viewport={replayViewport} className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-4 block">Our Promise</span>
            <h2 className="font-display text-4xl md:text-6xl">Why Choose Muslin Factory?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Trust & Support", desc: "With over 40 years in the fabric industry, we reliably support all your Muslin Cotton needs.", icon: `${ICON_BASE}/choose_icon1.png` },
              { title: "Quality & Economics", desc: "Committed to exceptional quality at competitive prices, ensuring the best value.", icon: `${ICON_BASE}/choose_icon2.png` },
              { title: "Ready Stock", desc: "No minimum order quantity with fast availability for your convenience.", icon: `${ICON_BASE}/choose_icon3.png` },
              { title: "Flexibility", desc: "Tailored production to match your exact requirements with precision.", icon: `${ICON_BASE}/choose_icon4.png` },
              { title: "Private Labelling", desc: "Build your brand with our expert craftsmanship and custom solutions.", icon: `${ICON_BASE}/choose_icon5.png` },
              { title: "Customer Friendly", desc: "Simple ordering process with a wide range of product choices.", icon: `${ICON_BASE}/choose_icon6.png` },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                viewport={replayViewport}
                whileHover={{ y: -6 }}
                className="flex gap-5 items-start group"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.12, type: "spring", stiffness: 180, damping: 15 }}
                  viewport={replayViewport}
                  className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-primary/5 shadow-[0_2px_12px_rgba(139,107,82,0.08)] group-hover:bg-primary/10 group-hover:shadow-[0_4px_20px_rgba(139,107,82,0.14)] transition-all duration-300"
                >
                  <img src={item.icon} alt={item.title} className="w-10 h-10 object-contain" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About ASERA Fabrics Section */}
      <section className="py-20 md:py-32 px-4 md:px-0 bg-muted/30 texture-linen">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={replayViewport} transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-4 block">About Asera Fabrics</span>
              <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6 text-foreground">
                About Muslin Factory <span className="italic">and Our Fabric</span>
              </h2>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed mb-6 font-serif">
                With over 40 years of expertise in the textile industry, Asera Group has proudly expanded its legacy by launching a new venture in 2019, specializing in the manufacturing of premium Muslin Cotton products. We are passionate about creating ultra-soft, 100% cotton muslin fabrics and garments, positioning ourselves as pioneers in the muslin industry.
              </p>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed mb-8 font-serif">
                At Asera Group, we are committed to providing exceptional quality at competitive prices. We maintain an extensive stock of crushed and plain muslin fabrics in a wide variety of colors and prints. Whether you're looking for bulk production, branded garments, or private labeling, we are ready to cater to your specific needs.
              </p>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed mb-8 font-serif">
                Explore a world of unmatched trust and craftsmanship, with <a href="https://muslinfactory.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">muslinfactory.com</a>. To learn more about Asera Group's Fabric Division, visit us at <a href="https://aserafabric.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">aserafabric.com</a>.
              </p>
              <motion.a whileHover={{ x: 5 }} href="/about" className="group flex items-center gap-3 text-sm uppercase tracking-widest font-bold border-b-2 border-foreground pb-2 hover:border-primary transition-all">
                Learn Our Story <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </motion.a>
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
                  <img src="public/asera.webp" alt="Craftsmanship" loading="lazy" decoding="async" className="h-full w-full object-cover saturate-[0.82] sepia-[0.08] contrast-[0.94]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(141,110,99,0.08),rgba(141,110,99,0.22))] mix-blend-multiply" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(216,163,177,0.14),transparent_28%)]" />
                  <div className="absolute inset-0 ring-1 ring-white/30" />
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact / Consultation Section */}
      <section id="consultation" className="relative overflow-hidden bg-[linear-gradient(180deg,#f8f1ec_0%,#f4ece6_100%)] px-4 py-20 md:px-0 md:py-32 texture-linen scroll-mt-28">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-[4%] top-16 h-52 w-52 rounded-full bg-secondary/12 blur-3xl" />
          <div className="absolute right-[8%] top-24 h-56 w-56 rounded-full bg-accent/12 blur-3xl" />
          <div className="absolute bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="container relative">
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr,0.95fr]">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={replayViewport}
              className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(180deg,rgba(255,249,244,0.96),rgba(247,239,233,0.94))] p-8 shadow-[0_24px_80px_rgba(116,84,61,0.12)] md:p-10"
            >
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -left-8 bottom-10 h-28 w-28 rounded-full border border-primary/10" />

              <span className="relative mb-5 inline-flex rounded-full border border-primary/15 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                Consultation Studio
              </span>
              <h2 className="relative font-display text-4xl leading-[0.95] text-foreground md:text-6xl">
                Consult with our <span className="italic text-primary">Experts</span>
              </h2>
              <p className="relative mt-6 max-w-2xl font-serif text-base leading-relaxed text-foreground/68 md:text-lg">
                Get fabric guidance, sourcing clarity, and production advice tailored to your brand, collection, or wholesale enquiry. We help turn ideas into practical next steps.
              </p>

              <div className="relative mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { value: "40+", label: "Years of textile experience" },
                  { value: "Fast", label: "Response for buyer enquiries" },
                  { value: "Custom", label: "Support for prints and private labels" },
                ].map((item) => (
                  <div key={item.label} className="rounded-[1.4rem] border border-white/70 bg-white/70 p-4 shadow-[0_14px_35px_rgba(116,84,61,0.08)] backdrop-blur-sm">
                    <div className="font-display text-3xl leading-none text-primary">{item.value}</div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/60">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="relative mt-8 space-y-4 text-sm text-foreground/72">
                {[
                  { icon: MapPin, content: <span>18/30 Thiruvengadam Street, West Mambalam, Chennai 600033</span> },
                  { icon: Building, content: <span>Branches: Surat, Tirupur, Bangalore</span> },
                  { icon: Phone, content: <a href="tel:+919500134411" className="transition-colors hover:text-primary">+91 9500134411 / 9444022297 / 8754981411</a> },
                  { icon: MessageCircle, content: <a href="https://wa.me/919500134411" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">WhatsApp: +91 9500134411</a> },
                  { icon: Mail, content: <a href="mailto:info@muslinfactory.com" className="transition-colors hover:text-primary">info@muslinfactory.com</a> },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                      viewport={replayViewport}
                      className="flex items-center gap-4 rounded-[1.25rem] border border-white/65 bg-white/55 px-4 py-4 backdrop-blur-sm"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">{item.content}</div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="relative mt-8 flex flex-wrap gap-4">
                <motion.a
                  href="https://wa.me/919500134411"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-[0_14px_35px_rgba(116,84,61,0.18)] transition"
                >
                  Start on WhatsApp <ArrowRight className="h-4 w-4" />
                </motion.a>
                <motion.a
                  href="mailto:info@muslinfactory.com"
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="inline-flex items-center rounded-full border border-primary/15 bg-white/72 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-foreground backdrop-blur-sm transition hover:text-primary"
                >
                  Email Our Team
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={replayViewport}
              className="relative"
            >
              <div className="absolute -right-4 top-8 hidden rounded-[1.25rem] border border-white/70 bg-white/78 px-4 py-3 shadow-[0_16px_40px_rgba(116,84,61,0.12)] backdrop-blur-sm md:block">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Direct support</span>
                <span className="mt-1 block font-display text-xl leading-none text-foreground">From sampling to dispatch</span>
              </div>

              <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(180deg,rgba(255,250,246,0.94),rgba(244,235,228,0.94))] p-8 shadow-[0_24px_80px_rgba(116,84,61,0.12)] md:p-10">
                <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(216,163,177,0.18),transparent_65%)]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Send an Enquiry</span>
                    <h3 className="mt-3 font-display text-3xl leading-[0.98] text-foreground">Tell us what you want to build</h3>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 text-primary shadow-[0_10px_25px_rgba(116,84,61,0.1)]">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                </div>

                <form className="relative mt-8 space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <input type="text" placeholder="Name" className="rounded-2xl border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                    <input type="email" placeholder="Email" className="rounded-2xl border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <input type="text" placeholder="Phone" className="rounded-2xl border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                    <input type="text" placeholder="Brand Name" className="rounded-2xl border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                  </div>
                  <textarea rows={5} placeholder="Share your product type, fabric requirement, quantity, colours, prints, or custom needs..." className="w-full rounded-[1.5rem] border border-border bg-background/85 px-4 py-3.5 outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/15" />
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-relaxed text-foreground/58">
                      Prefer WhatsApp? Mention your quantity and requirement and we’ll guide you faster.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-[0_14px_35px_rgba(116,84,61,0.18)] transition hover:bg-primary/90"
                    >
                      Send Message
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 px-4 md:px-0 bg-muted/20">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }} viewport={replayViewport} className="text-center mb-10">
            <h2 className="font-display text-4xl md:text-5xl">Visit Our <span className="italic">Location</span></h2>
          </motion.div>
          <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-warm-lg border border-warm-gold/15">
            <iframe src="https://www.google.com/maps?q=13.0381343,80.2226958&output=embed" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" className="w-full h-full"></iframe>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6">
            <p className="text-sm text-foreground/60">18/30 Thiruvengadam Street, West Mambalam, Chennai 600033</p>
            <a href="https://www.google.com/maps/dir/?api=1&destination=13.0381343,80.2226958" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition shadow-warm">Get Directions</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-foreground text-background pt-0 pb-16 md:pb-24 px-4 md:px-0">
        <div className="w-full overflow-hidden mb-16 md:mb-20">
          <svg viewBox="0 0 1200 12" className="w-full h-3 text-warm-gold/20" preserveAspectRatio="none">
            <path d="M0 6 Q 50 0, 100 6 T 200 6 T 300 6 T 400 6 T 500 6 T 600 6 T 700 6 T 800 6 T 900 6 T 1000 6 T 1100 6 T 1200 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-12 md:mb-16">
            <div className="col-span-1 md:col-span-2">
              <h2 className="font-display text-3xl md:text-4xl uppercase tracking-tight mb-4">The Muslin Factory</h2>
              <p className="max-w-md text-lg text-background/70 font-serif mb-6">Preserving the heritage of handcrafted muslin through sustainable practices and fair trade.</p>
              <div className="flex gap-4">
                <input type="email" placeholder="Your email address" className="bg-transparent border-b border-background/20 py-2 flex-grow focus:border-warm-gold/50 outline-none transition-colors text-background placeholder:text-background/40" />
                <button className="uppercase text-xs font-bold tracking-[0.15em] hover:text-warm-gold transition-colors">Subscribe</button>
              </div>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-background">Navigation</h4>
              <ul className="flex flex-col gap-3 text-background/60 text-sm">
                <li><a href="#home" className="hover:text-background transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-background transition-colors">About Us</a></li>
                <li><a href="/collection" className="hover:text-background transition-colors">Collection</a></li>
                <li><a href="/blog" className="hover:text-background transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-background">Connect</h4>
              <div className="flex gap-4 text-background/60">
                <a href="https://instagram.com/muslinfactory" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-5 h-5 cursor-pointer hover:text-background transition-colors" />
                </a>
                <a href="https://twitter.com/muslinfactory" target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-5 h-5 cursor-pointer hover:text-background transition-colors" />
                </a>
                <a href="https://facebook.com/muslinfactory" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-5 h-5 cursor-pointer hover:text-background transition-colors" />
                </a>
                <a href="https://wa.me/919500134411" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5 cursor-pointer hover:text-background transition-colors" />
                </a>
              </div>
              <div className="mt-6 text-background/50 text-sm space-y-2">
                <p>+91 9500134411</p>
                <p>info@muslinfactory.com</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 md:pt-12 border-t border-background/10 text-background/40 text-xs uppercase tracking-widest">
            <p>&copy; 2026 The Muslin Factory. All rights reserved.</p>
            <div className="flex gap-6 md:gap-8 mt-4 md:mt-0">
              <span className="hover:text-background cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-background cursor-pointer transition-colors">Terms of Service</span>
              <span className="hover:text-background cursor-pointer transition-colors">Shipping & Returns</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
