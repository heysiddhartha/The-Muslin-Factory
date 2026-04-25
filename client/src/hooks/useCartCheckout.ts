import { useLocation } from "wouter";
import { useAuth } from "../_core/hooks/useAuth";
import { trpc } from "../lib/trpc";
import type { CartItem } from "./useCart";

interface UseCartCheckoutOptions {
  cart: CartItem[];
  clearCart: () => void;
  closeCart: () => void;
}

export function useCartCheckout({
  cart,
  clearCart,
  closeCart,
}: UseCartCheckoutOptions) {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const utils = trpc.useUtils();

  const placeOrderMutation = trpc.orders.place.useMutation({
    onSuccess: async () => {
      clearCart();
      closeCart();
      await Promise.all([
        utils.orders.mine.invalidate(),
        utils.auth.me.invalidate(),
      ]);
      navigate("/account");
    },
  });

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    if (!isAuthenticated) {
      closeCart();
      navigate("/account");
      return;
    }

    await placeOrderMutation.mutateAsync({
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        quantity: item.quantity,
        price: item.price,
      })),
    });
  };

  return {
    handleCheckout,
    checkoutLabel: isAuthenticated
      ? placeOrderMutation.isPending
        ? "Placing Order..."
        : "Place Order"
      : "Sign In to Order",
    isCheckingOut: placeOrderMutation.isPending,
    checkoutError: placeOrderMutation.error?.message ?? null,
  };
}
