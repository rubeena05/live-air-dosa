"use client";

import { Check } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";
import OrderTrigger from "./OrderTrigger";

export default function PricingSection({ plans }) {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
      <RevealOnScroll className="text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Simple, spicy pricing
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">
          Pick a plan and let our drones handle the rest. Cancel anytime — no
          binding sambar contracts.
        </p>
      </RevealOnScroll>

      <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
        {plans.map((plan, index) => (
          <RevealOnScroll
            key={plan.name}
            delay={index * 150}
            direction={index === 0 ? "left" : "right"}
          >
            <article
              className={`pricing-card relative h-full rounded-3xl p-8 md:p-10 ${
                plan.featured ? "pricing-card-featured" : ""
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[var(--saffron)] to-[var(--masala)] px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">
                  {plan.price}
                </span>
                <span className="text-[var(--muted)]">{plan.period}</span>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--leaf)]" />
                    <span className="text-[var(--muted)]">{item}</span>
                  </li>
                ))}
              </ul>
              <OrderTrigger
                plan={plan.name}
                className={`mt-8 block w-full rounded-full py-3.5 text-center font-semibold transition ${
                  plan.featured
                    ? "bg-gradient-to-r from-[var(--saffron)] to-[var(--masala)] text-white shadow-lg hover:opacity-95"
                    : "border-2 border-[var(--saffron)] text-[var(--masala)] hover:bg-[var(--cream)]"
                }`}
              >
                {plan.cta}
              </OrderTrigger>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
