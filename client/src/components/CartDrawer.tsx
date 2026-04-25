import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { CartItem } from "../hooks/useCart";

interface CartDrawerProps {
  cart: CartItem[];
  cartCount: number;
  isOpen: boolean;
  onClose: () => void;
  onRemove: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onCheckout: () => void;
  checkoutLabel?: string;
  checkoutError?: string | null;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function CartDrawer({
  cart,
  cartCount,
  isOpen,
  onClose,
  onRemove,
  onUpdateQuantity,
  onCheckout,
  checkoutLabel = "Place Order",
  checkoutError,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasPricing = cart.some((item) => item.price > 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: 400 }}
        animate={{ x: 0 }}
        exit={{ x: 400 }}
        className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto border-l border-border bg-background shadow-[0_18px_60px_rgba(0,0,0,0.18)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="p-6">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl">Your Cart</h2>
                <p className="text-xs uppercase tracking-[0.16em] text-foreground/45">
                  {cartCount} item{cartCount === 1 ? "" : "s"} selected
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white/80 text-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Close cart"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="rounded-[1.5rem] border border-primary/10 bg-muted/30 px-6 py-10 text-center">
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="mb-6 space-y-4">
                {cart.map((item) => (
                  <motion.div key={item.id} layout className="flex gap-4 rounded-[1.5rem] border border-border/70 bg-white/75 p-4">
                    <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start gap-3">
                        <div>
                          <h3 className="font-semibold text-sm">{item.name}</h3>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.price > 0 ? `${formatCurrency(item.price)} each` : "Price to be confirmed"}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="ml-auto rounded-full p-2 transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center gap-2 pt-4">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="rounded-full p-2 transition-colors hover:bg-muted"
                          aria-label={`Decrease quantity for ${item.name}`}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="rounded-full p-2 transition-colors hover:bg-muted"
                          aria-label={`Increase quantity for ${item.name}`}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-border pt-5">
                <div className="mb-4 rounded-[1.25rem] border border-primary/10 bg-primary/5 px-4 py-3">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="uppercase tracking-[0.14em] text-foreground/55">Order Summary</span>
                    <span className="font-semibold text-primary">
                      {hasPricing ? formatCurrency(subtotal) : "Pricing shared after confirmation"}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCheckout}
                  className="w-full rounded-full bg-primary py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary/90"
                >
                  {checkoutLabel}
                </button>
                {checkoutError && <p className="mt-3 text-sm text-destructive">{checkoutError}</p>}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
