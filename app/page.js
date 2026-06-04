import {
  Bot,
  Clock,
  Drone,
  MapPin,
  Sparkles,
  Zap,
  Check,
  Mail,
  Phone,
} from "lucide-react";
import RevealOnScroll from "./components/RevealOnScroll";
import FloatingOrderButton from "./components/FloatingOrderButton";

const features = [
  {
    icon: Bot,
    title: "AI Route Optimizer",
    description:
      "Our neural network maps Bengaluru traffic in real time and picks the fastest sky-lane to your balcony.",
  },
  {
    icon: Clock,
    title: "8-Minute Guarantee",
    description:
      "From tawa to touchdown in under eight minutes. Late? Your next masala dosa is on us.",
  },
  {
    icon: Drone,
    title: "Thermal-Safe Pods",
    description:
      "Climate-controlled drone pods keep your dosa crispy and chutney cool from Koramangala to Indiranagar.",
  },
];

const plans = [
  {
    name: "Dosa Flyer",
    price: "₹199",
    period: "/month",
    description: "Perfect for weekend cravings and late-night study sessions.",
    features: [
      "5 drone deliveries per month",
      "Standard masala & plain dosa menu",
      "8-min delivery guarantee",
      "In-app order tracking",
    ],
    cta: "Start Flying",
    featured: false,
  },
  {
    name: "Dosa Captain",
    price: "₹499",
    period: "/month",
    description: "Unlimited crispiness for families, flatmates, and dosa devotees.",
    features: [
      "Unlimited deliveries",
      "Full menu + chef specials",
      "Priority drone fleet",
      "Free chutney refills",
      "24/7 concierge support",
    ],
    cta: "Go Unlimited",
    featured: true,
  },
];

export default function Home() {
  return (
    <div className="mesh-bg min-h-screen">
      <FloatingOrderButton />

      {/* Nav */}
      <header className="hero-animate mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--saffron)] to-[var(--masala)] text-lg font-bold text-white shadow-md">
            AD
          </span>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Air<span className="text-[var(--saffron)]">Dosa</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[var(--muted)] sm:flex">
          <a href="#features" className="transition-colors hover:text-[var(--masala)]">
            Features
          </a>
          <a href="#pricing" className="transition-colors hover:text-[var(--masala)]">
            Pricing
          </a>
          <a
            href="#pricing"
            className="rounded-full bg-[var(--saffron)] px-5 py-2.5 text-white transition hover:bg-[var(--masala)]"
          >
            Order Now
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-8 md:pb-32 md:pt-12">
        <div
          className="glow-orb pointer-events-none absolute -right-8 top-0 h-72 w-72 rounded-full bg-[var(--saffron)] opacity-30 blur-3xl"
          aria-hidden
        />
        <div
          className="glow-orb pointer-events-none absolute -left-12 bottom-0 h-56 w-56 rounded-full bg-[var(--leaf-light)] opacity-25 blur-3xl"
          style={{ animationDelay: "1.5s" }}
          aria-hidden
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="hero-animate hero-animate-delay-1 mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-4 py-1.5 text-sm font-medium text-[var(--leaf)] backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Now live in Bengaluru
            </p>
            <h1 className="hero-animate hero-animate-delay-1 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[3.5rem]">
              Crispy dosas,{" "}
              <span className="bg-gradient-to-r from-[var(--saffron)] to-[var(--masala)] bg-clip-text text-transparent">
                delivered by drone
              </span>{" "}
              in minutes
            </h1>
            <p className="hero-animate hero-animate-delay-2 mt-6 max-w-lg text-lg leading-relaxed text-[var(--muted)]">
              AirDosa is India&apos;s first AI-powered instant dosa delivery service.
              Hot, paper-thin dosas flown straight to your door — no traffic, no
              waiting, just{" "}
              <em className="font-medium text-[var(--masala)] not-italic">swadisht</em>{" "}
              perfection.
            </p>
            <div className="hero-animate hero-animate-delay-3 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--saffron)] to-[var(--masala)] px-7 py-3.5 font-semibold text-white shadow-lg shadow-orange-200/60 transition hover:scale-[1.02] hover:shadow-xl"
              >
                <Zap className="h-5 w-5" />
                Order Your First Dosa
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-6 py-3.5 font-semibold text-foreground transition hover:border-[var(--saffron)]"
              >
                See how it works
              </a>
            </div>
            <div className="hero-animate hero-animate-delay-3 mt-10 flex flex-wrap gap-6 text-sm text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[var(--leaf)]" />
                Koramangala · HSR · Indiranagar
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[var(--saffron)]" />
                Avg. 6 min delivery
              </span>
            </div>
          </div>

          <div className="hero-animate hero-animate-delay-2 relative flex justify-center lg:justify-end">
            <div className="drone-float relative w-full max-w-md">
              <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--cream)] to-white p-8 shadow-2xl shadow-orange-100/80">
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--muted)]">
                    Live order #AD-2847
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    In flight
                  </span>
                </div>
                <div className="flex items-center justify-center py-6">
                  <Drone className="h-28 w-28 text-[var(--saffron)]" strokeWidth={1.25} />
                </div>
                <div className="space-y-3 rounded-2xl bg-white p-4 shadow-inner">
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--muted)]">Masala Dosa × 2</span>
                    <span className="font-semibold">₹180</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--cream)]">
                    <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[var(--leaf)] to-[var(--leaf-light)] transition-all duration-1000" />
                  </div>
                  <p className="text-center text-xs font-medium text-[var(--leaf)]">
                    ETA: 4 min · 1.2 km away
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <RevealOnScroll className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why Bengaluru loves AirDosa
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--muted)]">
            We combined South Indian breakfast tradition with cutting-edge drone
            logistics — because hunger doesn&apos;t wait for traffic signals.
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <RevealOnScroll key={feature.title} delay={index * 120}>
                <article className="feature-card h-full rounded-2xl p-8">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--cream)] to-white text-[var(--saffron)] shadow-sm ring-1 ring-[var(--border)]">
                    <Icon className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">
                    {feature.description}
                  </p>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* Pricing */}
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
                <a
                  href="#"
                  className={`mt-8 block w-full rounded-full py-3.5 text-center font-semibold transition ${
                    plan.featured
                      ? "bg-gradient-to-r from-[var(--saffron)] to-[var(--masala)] text-white shadow-lg hover:opacity-95"
                      : "border-2 border-[var(--saffron)] text-[var(--masala)] hover:bg-[var(--cream)]"
                  }`}
                >
                  {plan.cta}
                </a>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-8 border-t border-[var(--border)] bg-white/60 backdrop-blur-sm">
        <RevealOnScroll>
          <div className="mx-auto max-w-6xl px-6 py-14">
            <div className="flex flex-col gap-10 md:flex-row md:justify-between">
              <div>
                <a href="#" className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--saffron)] to-[var(--masala)] text-sm font-bold text-white">
                    AD
                  </span>
                  <span className="text-lg font-bold">
                    Air<span className="text-[var(--saffron)]">Dosa</span>
                  </span>
                </a>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
                  AI-powered instant dosa delivery. Made with love (and ghee) in
                  Bengaluru, India.
                </p>
              </div>
              <div className="flex flex-wrap gap-12 text-sm">
                <div>
                  <p className="font-semibold text-foreground">Company</p>
                  <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>
                      <a href="#features" className="hover:text-[var(--masala)]">
                        About
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-[var(--masala)]">
                        Careers
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-[var(--masala)]">
                        Press
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Contact</p>
                  <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      hello@airdosa.in
                    </li>
                    <li className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      +91 80 1234 5678
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 text-xs text-[var(--muted)] sm:flex-row">
              <p>© {new Date().getFullYear()} AirDosa Technologies Pvt. Ltd.</p>
              <p>🇮🇳 Proudly engineered in Namma Bengaluru</p>
            </div>
          </div>
        </RevealOnScroll>
      </footer>
    </div>
  );
}
