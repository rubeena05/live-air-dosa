"use client";

import { useOrder } from "../providers/OrderProvider";

export default function OrderTrigger({
  plan = "Dosa Flyer",
  className = "",
  children,
  ...props
}) {
  const { openOrder } = useOrder();

  return (
    <button
      type="button"
      onClick={() => openOrder(plan)}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}
