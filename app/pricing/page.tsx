import { Check } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    name: "Starter",
    price: 0,
    description: "Perfect for solo operators getting started",
    features: [
      "1 device",
      "50 labels/month",
      "Basic product lookup",
      "Email support",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Essentials",
    price: 49,
    description: "For growing restaurants that need more",
    features: [
      "Unlimited labels",
      "3 staff accounts",
      "Product database",
      "Analytics dashboard",
      "Email support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Business",
    price: 99,
    description: "For operators who need the full suite",
    features: [
      "Everything in Essentials",
      "AI Inspection app",
      "Unlimited staff",
      "Audit pack export",
      "Multi-location dashboard",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: 199,
    setup: 299,
    description: "For chains and multi-location operators",
    features: [
      "Everything in Business",
      "White-glove onboarding",
      "API access",
      "Dedicated support",
      "99.9% SLA",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const allFeatures = [
  { name: "Devices", tiers: ["1", "1", "Unlimited", "Unlimited"] },
  { name: "Labels/month", tiers: ["50", "Unlimited", "Unlimited", "Unlimited"] },
  { name: "Staff accounts", tiers: ["1", "3", "Unlimited", "Unlimited"] },
  { name: "Product database", tiers: ["Basic", "Full", "Full", "Full"] },
  { name: "Analytics", tiers: [false, true, true, true] },
  { name: "AI Inspection app", tiers: [false, false, true, true] },
  { name: "Audit pack export", tiers: [false, false, true, true] },
  { name: "Multi-location dashboard", tiers: [false, false, true, true] },
  { name: "API access", tiers: [false, false, false, true] },
  { name: "White-glove onboarding", tiers: [false, false, false, true] },
  { name: "Dedicated support", tiers: [false, false, false, true] },
  { name: "SLA", tiers: [false, false, false, "99.9%"] },
];

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes, 60 days free, no credit card required. Try all features risk-free.",
  },
  {
    q: "What hardware do I need?",
    a: "Just a Raspberry Pi + thermal printer. We sell bundles at cost.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, cancel monthly anytime. No contracts, no hidden fees.",
  },
  {
    q: "How does the inspection app work?",
    a: "AI-generated checklists for opening, cleaning, temperature logs. Takes 60 seconds to generate your audit pack.",
  },
  {
    q: "What if I have multiple locations?",
    a: "Business tier includes multi-location dashboard. Enterprise for 10+ locations with dedicated support.",
  },
];

export default function PricingPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold">Simple, transparent pricing</h1>
        <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
          Start free. Scale as you grow. No surprise fees.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative p-6 border rounded-xl bg-card ${
                tier.popular ? "border-accent" : "border-border"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-semibold bg-accent text-white rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-semibold">{tier.name}</h3>
              <p className="mt-1 text-sm text-muted">{tier.description}</p>
              <div className="mt-4">
                <span className="text-4xl font-bold">${tier.price}</span>
                {tier.price > 0 && (
                  <span className="text-muted">/month</span>
                )}
                {tier.setup && (
                  <p className="text-sm text-muted mt-1">
                    + ${tier.setup} setup
                  </p>
                )}
              </div>
              <ul className="mt-6 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/demo"
                className={`mt-6 block w-full py-3 text-center font-semibold rounded-lg transition-all ${
                  tier.popular
                    ? "bg-accent text-white hover:bg-accent/90"
                    : "border border-border hover:border-accent"
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-center mb-8">Compare plans</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 text-left text-muted font-medium">Feature</th>
                <th className="py-4 text-center font-medium">Starter</th>
                <th className="py-4 text-center font-medium">Essentials</th>
                <th className="py-4 text-center font-medium text-accent">Business</th>
                <th className="py-4 text-center font-medium">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {allFeatures.map((feature, index) => (
                <tr key={feature.name} className="border-b border-border">
                  <td className="py-4 text-sm">{feature.name}</td>
                  {feature.tiers.map((value, i) => (
                    <td key={i} className="py-4 text-center text-sm">
                      {typeof value === "boolean" ? (
                        value ? (
                          <Check className="w-4 h-4 text-accent mx-auto" />
                        ) : (
                          <span className="text-muted">—</span>
                        )
                      ) : (
                        <span className={i === 2 ? "text-accent font-medium" : ""}>
                          {value}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="p-6 border border-border rounded-xl bg-card">
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-2 text-sm text-muted">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16">
        <h2 className="text-2xl font-bold">Start your free trial today</h2>
        <p className="mt-2 text-muted">60 days free, no credit card required</p>
        <Link
          href="/demo"
          className="inline-block mt-6 px-8 py-3 font-semibold bg-accent text-white rounded-lg hover:bg-accent/90 transition-all"
        >
          Get Started Free
        </Link>
      </section>
    </div>
  );
}
