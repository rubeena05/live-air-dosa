"use client";

import { ShoppingBag } from "lucide-react";

export default function FloatingOrderButton() {
  return (
    <a
      href="#pricing"
      className="floating-order-btn group"
      aria-label="Order now"
    >
      <ShoppingBag className="h-5 w-5 transition-transform group-hover:scale-110" />
      <span>Order Now</span>
    </a>
  );
}
