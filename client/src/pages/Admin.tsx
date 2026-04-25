import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock3, PackageSearch, Pencil, ShieldAlert, ShoppingBag, Trash2 } from "lucide-react";
import { ChangeEvent, FormEvent, useMemo, useState } from "react";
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
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));

const EMPTY_PRODUCT_FORM = {
  familySlug: "printed" as "printed" | "crushed" | "garments",
  productKind: "design" as "design" | "garment",
  name: "",
  category: "",
  code: "",
  note: "",
  story: "",
  image: "",
  price: 0,
  whatsappOnly: false,
  isActive: true,
  sortOrder: 0,
};

export default function Admin() {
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
  const { user, loading } = useAuth();
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);

  const isAdmin = user?.role === "admin";

  const ordersQuery = trpc.admin.orders.useQuery(undefined, {
    enabled: isAdmin,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const updateStatusMutation = trpc.admin.updateOrderStatus.useMutation({
    onSuccess: async () => {
      await Promise.all([
        utils.admin.orders.invalidate(),
        utils.orders.mine.invalidate(),
      ]);
    },
  });
  const catalogProductsQuery = trpc.admin.catalogProducts.useQuery(undefined, {
    enabled: isAdmin,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const createCatalogProductMutation = trpc.admin.createCatalogProduct.useMutation({
    onSuccess: async () => {
      setProductForm(EMPTY_PRODUCT_FORM);
      await Promise.all([
        utils.admin.catalogProducts.invalidate(),
        utils.catalog.list.invalidate(),
      ]);
    },
  });
  const updateCatalogProductMutation = trpc.admin.updateCatalogProduct.useMutation({
    onSuccess: async () => {
      setEditingProductId(null);
      setProductForm(EMPTY_PRODUCT_FORM);
      await Promise.all([
        utils.admin.catalogProducts.invalidate(),
        utils.catalog.list.invalidate(),
      ]);
    },
  });
  const deleteCatalogProductMutation = trpc.admin.deleteCatalogProduct.useMutation({
    onSuccess: async () => {
      if (editingProductId) {
        setEditingProductId(null);
        setProductForm(EMPTY_PRODUCT_FORM);
      }
      await Promise.all([
        utils.admin.catalogProducts.invalidate(),
        utils.catalog.list.invalidate(),
      ]);
    },
  });
  const importPrintedSeedMutation = trpc.admin.importPrintedSeed.useMutation({
    onSuccess: async () => {
      await Promise.all([
        utils.admin.catalogProducts.invalidate(),
        utils.catalog.list.invalidate(),
      ]);
    },
  });
  const uploadImageMutation = trpc.admin.uploadImage.useMutation({
    onSuccess: ({ path }) => {
      setProductForm((current) => ({
        ...current,
        image: path,
      }));
    },
  });

  const adminStats = useMemo(() => {
    const orders = ordersQuery.data ?? [];
    return {
      totalOrders: orders.length,
      pendingOrders: orders.filter((order) => order.status === "pending").length,
      paidOrders: orders.filter((order) => order.status === "paid").length,
      totalValue: orders.reduce((sum, order) => sum + order.totalAmount, 0),
    };
  }, [ordersQuery.data]);

  const catalogStats = useMemo(() => {
    const products = catalogProductsQuery.data ?? [];
    return {
      totalProducts: products.length,
      liveProducts: products.filter((product) => product.isActive === 1).length,
      printedProducts: products.filter((product) => product.familySlug === "printed").length,
      crushedProducts: products.filter((product) => product.familySlug === "crushed").length,
    };
  }, [catalogProductsQuery.data]);

  const handleProductSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      ...productForm,
      price: Number(productForm.price) || 0,
      sortOrder: Number(productForm.sortOrder) || 0,
      category: productForm.category.trim() || null,
      code: productForm.code.trim() || null,
      note: productForm.note.trim() || null,
      story: productForm.story.trim() || null,
      image: productForm.image.trim(),
    };

    if (editingProductId) {
      await updateCatalogProductMutation.mutateAsync({
        id: editingProductId,
        ...payload,
      });
      return;
    }

    await createCatalogProductMutation.mutateAsync(payload);
  };

  const beginEditProduct = (product: NonNullable<typeof catalogProductsQuery.data>[number]) => {
    setEditingProductId(product.id);
    setProductForm({
      familySlug: product.familySlug,
      productKind: product.productKind,
      name: product.name,
      category: product.category || "",
      code: product.code || "",
      note: product.note || "",
      story: product.story || "",
      image: product.image,
      price: product.price ?? 0,
      whatsappOnly: product.whatsappOnly === 1,
      isActive: product.isActive === 1,
      sortOrder: product.sortOrder ?? 0,
    });
  };

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Failed to read image file."));
      reader.readAsDataURL(file);
    });

    await uploadImageMutation.mutateAsync({
      fileName: file.name,
      dataUrl,
    });

    event.target.value = "";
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
                Admin Dashboard
              </span>
              <h1 className="font-display text-5xl leading-none md:text-7xl">
                Review orders, customer details, and current order status
              </h1>
              <p className="mx-auto mt-6 max-w-2xl font-serif text-base text-foreground/70 md:text-lg">
                A dedicated order-management view so you can monitor new requests without opening the
                database directly.
              </p>
            </motion.div>
          </div>
        </section>

        {loading ? (
          <section className="px-4 pb-20 md:px-0 md:pb-28">
            <div className="container">
              <div className="rounded-[2rem] border border-primary/12 bg-white/75 p-10 text-center shadow-[0_26px_70px_rgba(129,104,86,0.10)]">
                <p className="font-serif text-lg text-foreground/65">Checking admin access...</p>
              </div>
            </div>
          </section>
        ) : !isAdmin ? (
          <section className="px-4 pb-20 md:px-0 md:pb-28">
            <div className="container">
              <div className="mx-auto max-w-3xl rounded-[2rem] border border-primary/12 bg-white/80 p-10 text-center shadow-[0_26px_70px_rgba(129,104,86,0.10)]">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-primary/8 text-primary">
                  <ShieldAlert className="h-8 w-8" />
                </div>
                <h2 className="mt-6 font-display text-4xl">Admin access required</h2>
                <p className="mx-auto mt-4 max-w-2xl font-serif text-base leading-8 text-foreground/68">
                  This page is only for admin users. Sign in with your admin account, or set your user role to
                  admin in the database for the owner account.
                </p>
                <a
                  href="/account"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary/90"
                >
                  Go to Account
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </section>
        ) : (
          <section className="px-4 pb-20 md:px-0 md:pb-28">
            <div className="container space-y-8">
              <div className="grid gap-5 md:grid-cols-4">
                <article className="rounded-[1.75rem] border border-primary/12 bg-white/78 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary/8 text-primary">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Total Orders</p>
                  <p className="mt-2 font-display text-4xl">{adminStats.totalOrders}</p>
                </article>
                <article className="rounded-[1.75rem] border border-primary/12 bg-white/78 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary/8 text-primary">
                    <Clock3 className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Pending</p>
                  <p className="mt-2 font-display text-4xl">{adminStats.pendingOrders}</p>
                </article>
                <article className="rounded-[1.75rem] border border-primary/12 bg-white/78 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary/8 text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Paid</p>
                  <p className="mt-2 font-display text-4xl">{adminStats.paidOrders}</p>
                </article>
                <article className="rounded-[1.75rem] border border-primary/12 bg-white/78 p-6 shadow-[0_20px_55px_rgba(129,104,86,0.08)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary/8 text-primary">
                    <PackageSearch className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Order Value</p>
                  <p className="mt-2 font-display text-4xl">
                    {adminStats.totalValue > 0 ? formatCurrency(adminStats.totalValue) : "Pending"}
                  </p>
                </article>
              </div>

              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={replayViewport}
                transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                className="rounded-[2rem] border border-primary/12 bg-white/75 p-6 shadow-[0_24px_70px_rgba(129,104,86,0.10)] md:p-8"
              >
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      Product Manager
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl">WooCommerce-style catalog control</h2>
                  </div>
                  <div className="max-w-xl">
                    <p className="font-serif text-sm leading-7 text-foreground/62 md:text-base">
                      Add products, update prices, swap images, change product status, and control what appears
                      on the collection page from one panel.
                    </p>
                    <button
                      type="button"
                      onClick={() => importPrintedSeedMutation.mutate()}
                      disabled={importPrintedSeedMutation.isPending}
                      className="mt-4 rounded-full border border-primary/15 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary/30 disabled:opacity-70"
                    >
                      {importPrintedSeedMutation.isPending ? "Importing Product Seed..." : "Import Product Seed"}
                    </button>
                    {importPrintedSeedMutation.data && (
                      <p className="mt-3 text-sm text-foreground/62">
                        Imported {importPrintedSeedMutation.data.importedCount} new products from the cleaned PDF set.
                      </p>
                    )}
                    {importPrintedSeedMutation.error && (
                      <p className="mt-3 text-sm text-destructive">{importPrintedSeedMutation.error.message}</p>
                    )}
                  </div>
                </div>

                <div className="mb-8 grid gap-5 md:grid-cols-4">
                  <article className="rounded-[1.5rem] border border-primary/10 bg-background/80 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Total Products</p>
                    <p className="mt-3 font-display text-4xl">{catalogStats.totalProducts}</p>
                  </article>
                  <article className="rounded-[1.5rem] border border-primary/10 bg-background/80 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Live Products</p>
                    <p className="mt-3 font-display text-4xl">{catalogStats.liveProducts}</p>
                  </article>
                  <article className="rounded-[1.5rem] border border-primary/10 bg-background/80 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Printed</p>
                    <p className="mt-3 font-display text-4xl">{catalogStats.printedProducts}</p>
                  </article>
                  <article className="rounded-[1.5rem] border border-primary/10 bg-background/80 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/48">Crushed</p>
                    <p className="mt-3 font-display text-4xl">{catalogStats.crushedProducts}</p>
                  </article>
                </div>

                <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
                  <form onSubmit={handleProductSubmit} className="rounded-[1.75rem] border border-primary/10 bg-background/80 p-5 md:p-6">
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-3xl">
                          {editingProductId ? "Edit Product" : "Add Product"}
                        </h3>
                        <p className="mt-2 text-sm text-foreground/56">
                          Use image paths like `public/printed1.jpg` or a full image URL.
                        </p>
                      </div>
                      {editingProductId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProductId(null);
                            setProductForm(EMPTY_PRODUCT_FORM);
                          }}
                          className="rounded-full border border-primary/12 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Family</span>
                        <select
                          value={productForm.familySlug}
                          onChange={(event) =>
                            setProductForm((current) => ({
                              ...current,
                              familySlug: event.target.value as "printed" | "crushed" | "garments",
                            }))
                          }
                          className="w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        >
                          <option value="printed">Printed</option>
                          <option value="crushed">Crushed</option>
                          <option value="garments">Garments</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Type</span>
                        <select
                          value={productForm.productKind}
                          onChange={(event) =>
                            setProductForm((current) => ({
                              ...current,
                              productKind: event.target.value as "design" | "garment",
                            }))
                          }
                          className="w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        >
                          <option value="design">Design / Fabric</option>
                          <option value="garment">Garment / Enquiry</option>
                        </select>
                      </label>

                      <label className="block md:col-span-2">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Product Name</span>
                        <input
                          value={productForm.name}
                          onChange={(event) => setProductForm((current) => ({ ...current, name: event.target.value }))}
                          className="w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                          required
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Category</span>
                        <input
                          value={productForm.category}
                          onChange={(event) => setProductForm((current) => ({ ...current, category: event.target.value }))}
                          className="w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Code</span>
                        <input
                          value={productForm.code}
                          onChange={(event) => setProductForm((current) => ({ ...current, code: event.target.value }))}
                          className="w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Price (INR)</span>
                        <input
                          type="number"
                          min="0"
                          value={productForm.price}
                          onChange={(event) => setProductForm((current) => ({ ...current, price: Number(event.target.value) }))}
                          className="w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Sort Order</span>
                        <input
                          type="number"
                          min="0"
                          value={productForm.sortOrder}
                          onChange={(event) => setProductForm((current) => ({ ...current, sortOrder: Number(event.target.value) }))}
                          className="w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        />
                      </label>

                      <label className="block md:col-span-2">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Image Path / URL</span>
                          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary/12 bg-white px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:border-primary/30">
                            {uploadImageMutation.isPending ? "Uploading..." : "Upload Image"}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleImageUpload}
                            />
                          </label>
                        </div>
                        <input
                          value={productForm.image}
                          onChange={(event) => setProductForm((current) => ({ ...current, image: event.target.value }))}
                          className="w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                          placeholder="public/printed1.jpg"
                          required
                        />
                        {productForm.image && (
                          <div className="mt-3 h-28 w-28 overflow-hidden rounded-[1rem] border border-primary/10 bg-white">
                            <img
                              src={resolveAssetPath(productForm.image)}
                              alt="Selected product preview"
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                      </label>

                      <label className="block md:col-span-2">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Short Note</span>
                        <textarea
                          value={productForm.note}
                          onChange={(event) => setProductForm((current) => ({ ...current, note: event.target.value }))}
                          className="min-h-[110px] w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        />
                      </label>

                      <label className="block md:col-span-2">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-foreground/52">Story / Description</span>
                        <textarea
                          value={productForm.story}
                          onChange={(event) => setProductForm((current) => ({ ...current, story: event.target.value }))}
                          className="min-h-[130px] w-full rounded-[1rem] border border-primary/12 bg-white px-4 py-3 outline-none transition-colors focus:border-primary/35"
                        />
                      </label>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-6">
                      <label className="flex items-center gap-3 text-sm text-foreground/66">
                        <input
                          type="checkbox"
                          checked={productForm.whatsappOnly}
                          onChange={(event) =>
                            setProductForm((current) => ({ ...current, whatsappOnly: event.target.checked }))
                          }
                        />
                        WhatsApp enquiry only
                      </label>
                      <label className="flex items-center gap-3 text-sm text-foreground/66">
                        <input
                          type="checkbox"
                          checked={productForm.isActive}
                          onChange={(event) =>
                            setProductForm((current) => ({ ...current, isActive: event.target.checked }))
                          }
                        />
                        Visible on website
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={createCatalogProductMutation.isPending || updateCatalogProductMutation.isPending}
                      className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary/90 disabled:opacity-70"
                    >
                      {editingProductId
                        ? updateCatalogProductMutation.isPending
                          ? "Saving Changes..."
                          : "Update Product"
                        : createCatalogProductMutation.isPending
                          ? "Adding Product..."
                          : "Add Product"}
                    </button>

                    {(createCatalogProductMutation.error || updateCatalogProductMutation.error) && (
                      <p className="mt-4 text-sm text-destructive">
                        {createCatalogProductMutation.error?.message || updateCatalogProductMutation.error?.message}
                      </p>
                    )}
                    {uploadImageMutation.error && (
                      <p className="mt-4 text-sm text-destructive">{uploadImageMutation.error.message}</p>
                    )}
                  </form>

                  <div className="rounded-[1.75rem] border border-primary/10 bg-background/80 p-5 md:p-6">
                    <div className="mb-6">
                      <h3 className="font-display text-3xl">Current Catalog</h3>
                      <p className="mt-2 text-sm text-foreground/56">
                        Every change here updates the collection page catalog.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {catalogProductsQuery.isLoading ? (
                        <p className="text-sm text-foreground/60">Loading catalog...</p>
                      ) : catalogProductsQuery.data && catalogProductsQuery.data.length > 0 ? (
                        catalogProductsQuery.data.map((product) => (
                          <article
                            key={product.id}
                            className="rounded-[1.3rem] border border-primary/10 bg-white/80 p-4"
                          >
                            <div className="flex gap-4">
                              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[1rem] bg-muted/40">
                                <img
                                  src={resolveAssetPath(product.image)}
                                  alt={product.name}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="rounded-full bg-primary/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                                    {product.familySlug}
                                  </span>
                                  <span className="rounded-full bg-secondary/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/64">
                                    {product.productKind}
                                  </span>
                                  {product.isActive === 1 ? (
                                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                                      live
                                    </span>
                                  ) : (
                                    <span className="rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-600">
                                      hidden
                                    </span>
                                  )}
                                </div>
                                <h4 className="mt-3 font-display text-2xl leading-tight">{product.name}</h4>
                                <p className="mt-2 text-sm text-foreground/56">
                                  {product.code ? `${product.code} | ` : ""}
                                  {product.category || "No category"}
                                </p>
                                <p className="mt-2 text-sm text-primary">
                                  {product.whatsappOnly === 1 || (product.price ?? 0) <= 0
                                    ? "WhatsApp / price on request"
                                    : formatCurrency(product.price ?? 0)}
                                </p>
                              </div>
                            </div>
                            <div className="mt-4 flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => beginEditProduct(product)}
                                className="inline-flex items-center gap-2 rounded-full border border-primary/12 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteCatalogProductMutation.mutate({ id: product.id })}
                                disabled={deleteCatalogProductMutation.isPending}
                                className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-700 disabled:opacity-70"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Delete
                              </button>
                            </div>
                          </article>
                        ))
                      ) : (
                        <p className="text-sm text-foreground/60">No catalog products found.</p>
                      )}
                    </div>

                    {deleteCatalogProductMutation.error && (
                      <p className="mt-4 text-sm text-destructive">{deleteCatalogProductMutation.error.message}</p>
                    )}
                  </div>
                </div>
              </motion.section>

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
                      Incoming Orders
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl">All customer orders</h2>
                  </div>
                  <p className="max-w-xl font-serif text-sm leading-7 text-foreground/62 md:text-base">
                    Review recent customer submissions, check product combinations, and move order status as
                    work progresses.
                  </p>
                </div>

                {ordersQuery.isLoading ? (
                  <p className="font-serif text-base text-foreground/60">Loading orders...</p>
                ) : ordersQuery.data && ordersQuery.data.length > 0 ? (
                  <div className="space-y-5">
                    {ordersQuery.data.map((order) => (
                      <article
                        key={order.id}
                        className="rounded-[1.6rem] border border-primary/10 bg-background/80 p-5 shadow-[0_12px_32px_rgba(129,104,86,0.06)]"
                      >
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-3">
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                                {order.orderNumber}
                              </p>
                              <span className="rounded-full bg-primary/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                                {order.status}
                              </span>
                            </div>
                            <h3 className="mt-3 font-display text-3xl">{order.customerName}</h3>
                            <div className="mt-4 space-y-2 text-sm text-foreground/58">
                              <p>{order.customerEmail || "No email captured"}</p>
                              <p>Placed on {formatDate(order.createdAt)}</p>
                              <p>{order.items.length} item{order.items.length === 1 ? "" : "s"} in this order</p>
                            </div>
                          </div>

                          <div className="flex flex-col gap-3 lg:items-end">
                            <p className="font-display text-3xl">
                              {order.totalAmount > 0 ? formatCurrency(order.totalAmount) : "Pending confirmation"}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {(["pending", "paid", "cancelled"] as const).map((status) => {
                                const isActive = order.status === status;
                                return (
                                  <button
                                    key={status}
                                    type="button"
                                    onClick={() => updateStatusMutation.mutate({ orderId: order.id, status })}
                                    disabled={updateStatusMutation.isPending}
                                    className={`rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all ${
                                      isActive
                                        ? status === "paid"
                                          ? "bg-green-700 text-white"
                                          : status === "cancelled"
                                            ? "bg-rose-700 text-white"
                                            : "bg-primary text-white"
                                        : "border border-primary/12 bg-white text-foreground/60 hover:border-primary/30 hover:text-primary"
                                    }`}
                                  >
                                    {status}
                                  </button>
                                );
                              })}
                            </div>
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
                  </div>
                )}

                {updateStatusMutation.error && (
                  <p className="mt-5 text-sm text-destructive">{updateStatusMutation.error.message}</p>
                )}
              </motion.section>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
