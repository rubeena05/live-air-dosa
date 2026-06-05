"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, X } from "lucide-react";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

const DOSA_OPTIONS = ["Masala Dosa", "Plain Dosa", "Rava Dosa", "Cheese Dosa"];

export default function OrderModal({ open, plan, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dosaType: "Masala Dosa",
    address: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setStatus("idle");
      setError("");
    }
  }, [open]);

  if (!open) return null;

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }

    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured yet. Add your project keys in Vercel.");
      return;
    }

    const supabase = getSupabase();
    if (!supabase) {
      setError("Could not connect to Supabase.");
      return;
    }

    setStatus("loading");

    const { error: insertError } = await supabase.from("orders").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      plan,
      dosa_type: form.dosaType,
      address: form.address.trim() || null,
      status: "pending",
    });

    if (insertError) {
      setStatus("error");
      setError(insertError.message);
      return;
    }

    setStatus("success");
    setForm({
      name: "",
      email: "",
      phone: "",
      dosaType: "Masala Dosa",
      address: "",
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-[var(--border)] bg-white p-6 shadow-2xl md:p-8"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[var(--muted)] transition hover:bg-[var(--cream)] hover:text-foreground"
          aria-label="Close order form"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "success" ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <Check className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Order received!</h2>
            <p className="mt-3 text-[var(--muted)]">
              Your {plan} order is saved. A drone is warming up the tawa.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-gradient-to-r from-[var(--saffron)] to-[var(--masala)] px-6 py-3 font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--saffron)]">
              {plan}
            </p>
            <h2 id="order-modal-title" className="mt-1 text-2xl font-bold text-foreground">
              Order your dosa
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Fill in your details and we&apos;ll dispatch a drone from Bengaluru.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-foreground">Name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={updateField("name")}
                  required
                  className="mt-1 w-full rounded-xl border border-[var(--border)] px-4 py-3 outline-none transition focus:border-[var(--saffron)]"
                  placeholder="Your name"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-foreground">Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={updateField("email")}
                  required
                  className="mt-1 w-full rounded-xl border border-[var(--border)] px-4 py-3 outline-none transition focus:border-[var(--saffron)]"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-foreground">Phone</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={updateField("phone")}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] px-4 py-3 outline-none transition focus:border-[var(--saffron)]"
                  placeholder="+91 98765 43210"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-foreground">Dosa type</span>
                <select
                  value={form.dosaType}
                  onChange={updateField("dosaType")}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--saffron)]"
                >
                  {DOSA_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-foreground">Delivery address</span>
                <textarea
                  value={form.address}
                  onChange={updateField("address")}
                  rows={2}
                  className="mt-1 w-full resize-none rounded-xl border border-[var(--border)] px-4 py-3 outline-none transition focus:border-[var(--saffron)]"
                  placeholder="Koramangala, Bengaluru"
                />
              </label>

              {error && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--saffron)] to-[var(--masala)] py-3.5 font-semibold text-white transition hover:opacity-95 disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending order...
                  </>
                ) : (
                  "Confirm Order"
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
