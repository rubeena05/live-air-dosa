"use client";

import { ShoppingBag } from "lucide-react";
import { useOrder } from "../providers/OrderProvider";

export default function FloatingOrderButton() {
  const { openOrder } = useOrder();

  return (
    <button
      type="button"
      onClick={() => openOrder("Dosa Captain")}
      className="floating-order-btn group"
      aria-label="Order now"
    >
      <ShoppingBag className="h-5 w-5 transition-transform group-hover:scale-110" />
      <span>Order Now</span>
    </button>
  );
}
