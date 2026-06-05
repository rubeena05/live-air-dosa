"use client";

import { createContext, useCallback, useContext, useState } from "react";
import OrderModal from "../components/OrderModal";

const OrderContext = createContext(null);

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used within OrderProvider");
  }
  return context;
}

export default function OrderProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Dosa Flyer");

  const openOrder = useCallback((plan = "Dosa Flyer") => {
    setSelectedPlan(plan);
    setOpen(true);
  }, []);

  const closeOrder = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <OrderContext.Provider value={{ openOrder, closeOrder }}>
      {children}
      <OrderModal
        open={open}
        plan={selectedPlan}
        onClose={closeOrder}
      />
    </OrderContext.Provider>
  );
}
