import { motion } from "framer-motion";
import { ArrowRight, Package, ShieldCheck, ShoppingBag, UserRound } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import CartDrawer from "../components/CartDrawer";
import SiteHeader from "../components/SiteHeader";
import { useAuth } from "../_core/hooks/useAuth";
import { trpc } from "../lib/trpc";
import { useCart } from "../hooks/useCart";
import { useCartCheckout } from "../hooks/useCartCheckout";

const replayViewport = { once: false, amount: 0.2 } as const;
const resolveAssetPath = (path: string | null) =>
  path ? (path.startsWith("http") || path.startsWith("/") ? path : `/${path.replace(/^\/?public\//, "")}`) : "";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (value: string | Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));

export default function Account() {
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
  const utils = trpc.useUtils();
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [signInForm, setSignInForm] = useState({ email: "", password: "" });
  const [signUpForm, setSignUpForm] = useState({ name: "", email: "", password: "" });

  const signInMutation = trpc.auth.signIn.useMutation({
    onSuccess: async () => {
      await utils.auth.me.invalidate();
      await utils.orders.mine.invalidate();
    },
  });
  const signUpMutation = trpc.auth.signUp.useMutation({
    onSuccess: async () => {
      await utils.auth.me.invalidate();
      await utils.orders.mine.invalidate();
    },
  });

  const ordersQuery = trpc.orders.mine.useQuery(undefined, {
    enabled: isAuthenticated,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const accountStats = useMemo(() => {
    const orders = ordersQuery.data ?? [];
    return {
      totalOrders: orders.length,
      totalItems: orders.reduce((sum, order) => sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0),
      totalValue: orders.reduce((sum, order) => sum + order.totalAmount, 0),
    };
  }, [ordersQuery.data]);

  const authError = signInMutation.error?.message ?? signUpMutation.error?.message ?? null;

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await signInMutation.mutateAsync(signInForm);
  };

  const handleSignUp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await signUpMutation.mutateAsync({
      name: signUpForm.name,
      email: signUpForm.email,
      password: signUpForm.password,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground texture-linen">
      <SiteHeader currentPage="account" cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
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
            <div className="absolute left-[7%] top-14 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-[10%] h-64 w-64 rounded-full bg-secondary/18 blur-3xl" />
          </div>

          <div className="container relative">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={replayViewport}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="mx-auto max-w-4xl text-center"
            >
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.24em] text-primary">
                Your Account
              </span>
              <h1 className="font-display text-5xl leading-none md:text-7xl">
                Sign in, place orders, and track your muslin purchases
              </h1>
              <p className="mx-auto mt-6 max-w-2xl font-serif text-base text-foreground/70 md:text-lg">
                A proper account area for customers to create profiles, submit orders, and revisit past
                purchases from one place.
              </p>
            </motion.div>
          </div>
        </section>

        {loading ? (
          <section className="px-4 pb-20 md:px-0 md:pb-28">
            <div className="container">
              <div className="rounded-[2rem] border border-primary/12 bg-white/75 p-10 text-center shadow-[0_26px_70px_rgba(129,104,86,0.10)]">
                <p className="font-serif text-lg text-foreground/65">Loading your account...</p>
              </div>
            </div>
          </section>
        ) : isAuthenticated ? (
          <section className="px-4 pb-20 md:px-0 md:pb-28">
            <div className="container space-y-8">
              <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                <motion.article
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={replayViewport}
                  transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                  className="rounded-[2rem] border border-primary/12 bg-white/78 p-8 shadow-[0_24px_70px_rgba(129,104,86,0.10)]"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-primary/8 text-primary">
                    <UserRound className="h-7 w-7" />
                  </div>
                  <h2 className="mt-6 font-display text-4xl">Welcome back{user?.name ? `, ${user.name}` : ""}</h2>
                  <p className="mt-4 font-serif text-base leading-7 text-foreground/68">
                    Your account keeps order requests together so printed muslin, crushed muslin, and future
                    paid products can all move through one customer journey.
                  </p>
                  <div className="mt-6 space-y-3 text-sm text-foreground/60">
                    <p>Email: {user?.email || "No email saved yet"}</p>
                    <p>Signed in via: {user?.loginMethod || "email"}</p>
                    <p>Last active: {user?.lastSignedIn ? formatDate(user.lastSignedIn) : "Today"}</p>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="/collection"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary/90"
                    >
                      Continue Shopping
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    {user?.role === "admin" && (
                      <a
                        href="/admin"
                        className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary/30"
                      >
                        Open Admin
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => logout()}
                      className="rounded-full border border-primary/15 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary/30"
                    >
                      Sign Out
                    </button>
                  </div>
                </motion.article>

                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={replayViewport}
                  transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                  className="grid gap-5 md:grid-cols-3"
                >
                  <article className="rounded-[1.75rem] border border-primary/12 bg-white/78 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary/8 text-primary">
                      <ShoppingBag className="h-5 w-5" />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Orders</p>
                    <p className="mt-2 font-display text-4xl">{accountStats.totalOrders}</p>
                  </article>
                  <article className="rounded-[1.75rem] border border-primary/12 bg-white/78 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary/8 text-primary">
                      <Package className="h-5 w-5" />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Items Ordered</p>
                    <p className="mt-2 font-display text-4xl">{accountStats.totalItems}</p>
                  </article>
                  <article className="rounded-[1.75rem] border border-primary/12 bg-white/78 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary/8 text-primary">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Order Value</p>
                    <p className="mt-2 font-display text-4xl">
                      {accountStats.totalValue > 0 ? formatCurrency(accountStats.totalValue) : "Pending"}
                    </p>
                  </article>
                </motion.div>
              </div>

              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={replayViewport}
                transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                className="rounded-[2rem] border border-primary/12 bg-white/75 p-6 shadow-[0_24px_70px_rgba(129,104,86,0.10)] md:p-8"
              >
                <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      Purchase History
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl">Your recent orders</h2>
                  </div>
                  <p className="max-w-xl font-serif text-sm leading-7 text-foreground/62 md:text-base">
                    Each order request is saved to your account so you can revisit what was purchased and what
                    is still awaiting confirmation.
                  </p>
                </div>

                {ordersQuery.isLoading ? (
                  <p className="font-serif text-base text-foreground/60">Loading order history...</p>
                ) : ordersQuery.data && ordersQuery.data.length > 0 ? (
                  <div className="space-y-5">
                    {ordersQuery.data.map((order) => (
                      <article
                        key={order.id}
                        className="rounded-[1.6rem] border border-primary/10 bg-background/80 p-5 shadow-[0_12px_32px_rgba(129,104,86,0.06)]"
                      >
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                                {order.orderNumber}
                              </p>
                              <span className="rounded-full bg-primary/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                                {order.status}
                              </span>
                            </div>
                            <h3 className="mt-3 font-display text-3xl">Order placed on {formatDate(order.createdAt)}</h3>
                            <p className="mt-3 text-sm text-foreground/55">
                              {order.customerEmail || "Customer email not available"}
                            </p>
                          </div>
                          <div className="text-left md:text-right">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Total</p>
                            <p className="mt-2 font-display text-3xl">
                              {order.totalAmount > 0 ? formatCurrency(order.totalAmount) : "Pending confirmation"}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                          {order.items.map((item) => (
                            <div
                              key={item.id}
                              className="flex gap-4 rounded-[1.25rem] border border-primary/10 bg-white/80 p-4"
                            >
                              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[1rem] bg-muted/40">
                                {item.productImage ? (
                                  <img
                                    src={resolveAssetPath(item.productImage)}
                                    alt={item.productName}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                  />
                                ) : null}
                              </div>
                              <div className="min-w-0 flex-1">
                                <h4 className="font-semibold text-sm text-foreground">{item.productName}</h4>
                                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-foreground/45">
                                  Qty {item.quantity}
                                </p>
                                <p className="mt-3 text-sm text-primary">
                                  {item.lineTotal > 0 ? formatCurrency(item.lineTotal) : "Price to be confirmed"}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[1.75rem] border border-primary/10 bg-background/80 px-6 py-12 text-center">
                    <p className="font-serif text-lg text-foreground/62">No orders yet.</p>
                    <a
                      href="/collection"
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary/90"
                    >
                      Explore Collection
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </motion.section>
            </div>
          </section>
        ) : (
          <section className="px-4 pb-20 md:px-0 md:pb-28">
            <div className="container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <motion.article
                initial={{ opacity: 0, x: -26 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={replayViewport}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="rounded-[2rem] border border-primary/12 bg-white/78 p-8 shadow-[0_24px_70px_rgba(129,104,86,0.10)] md:p-10"
              >
                <span className="mb-4 block text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  Customer Access
                </span>
                <h2 className="font-display text-4xl md:text-5xl">Create an account for a real shopping journey</h2>
                <p className="mt-5 max-w-xl font-serif text-base leading-8 text-foreground/68">
                  Customers can now create their own account, place product orders from the cart, and revisit
                  earlier purchases from a dedicated account area instead of relying only on enquiry flows.
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {[
                    {
                      title: "Saved account",
                      description: "Keep your details ready for future orders.",
                    },
                    {
                      title: "Order tracking",
                      description: "Review item lists and order status later.",
                    },
                    {
                      title: "Growing backend",
                      description: "Ready for payment and richer order flows next.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="rounded-[1.5rem] border border-primary/10 bg-background/80 p-5">
                      <h3 className="font-display text-2xl">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-foreground/58">{item.description}</p>
                    </div>
                  ))}
                </div>
              </motion.article>

              <motion.section
                initial={{ opacity: 0, x: 26 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={replayViewport}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="rounded-[2rem] border border-primary/12 bg-white/80 p-8 shadow-[0_24px_70px_rgba(129,104,86,0.10)] md:p-10"
              >
                <div className="mb-8 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setMode("signIn")}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all ${
                      mode === "signIn"
                        ? "bg-primary text-white shadow-[0_10px_24px_rgba(129,104,86,0.18)]"
                        : "border border-primary/12 bg-background/80 text-foreground/62"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("signUp")}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all ${
                      mode === "signUp"
                        ? "bg-primary text-white shadow-[0_10px_24px_rgba(129,104,86,0.18)]"
                        : "border border-primary/12 bg-background/80 text-foreground/62"
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                {mode === "signIn" ? (
                  <form className="space-y-5" onSubmit={handleSignIn}>
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">
                        Email
                      </label>
                      <input
                        type="email"
                        value={signInForm.email}
                        onChange={(event) => setSignInForm((current) => ({ ...current, email: event.target.value }))}
                        className="w-full rounded-[1.2rem] border border-primary/12 bg-background/80 px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        placeholder="you@example.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">
                        Password
                      </label>
                      <input
                        type="password"
                        value={signInForm.password}
                        onChange={(event) => setSignInForm((current) => ({ ...current, password: event.target.value }))}
                        className="w-full rounded-[1.2rem] border border-primary/12 bg-background/80 px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        placeholder="Minimum 8 characters"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={signInMutation.isPending}
                      className="w-full rounded-full bg-primary py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {signInMutation.isPending ? "Signing In..." : "Sign In"}
                    </button>
                  </form>
                ) : (
                  <form className="space-y-5" onSubmit={handleSignUp}>
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={signUpForm.name}
                        onChange={(event) => setSignUpForm((current) => ({ ...current, name: event.target.value }))}
                        className="w-full rounded-[1.2rem] border border-primary/12 bg-background/80 px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">
                        Email
                      </label>
                      <input
                        type="email"
                        value={signUpForm.email}
                        onChange={(event) => setSignUpForm((current) => ({ ...current, email: event.target.value }))}
                        className="w-full rounded-[1.2rem] border border-primary/12 bg-background/80 px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        placeholder="you@example.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">
                        Password
                      </label>
                      <input
                        type="password"
                        value={signUpForm.password}
                        onChange={(event) => setSignUpForm((current) => ({ ...current, password: event.target.value }))}
                        className="w-full rounded-[1.2rem] border border-primary/12 bg-background/80 px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        placeholder="Minimum 8 characters"
                        minLength={8}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={signUpMutation.isPending}
                      className="w-full rounded-full bg-primary py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {signUpMutation.isPending ? "Creating Account..." : "Create Account"}
                    </button>
                  </form>
                )}

                {authError && <p className="mt-4 text-sm text-destructive">{authError}</p>}
              </motion.section>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
