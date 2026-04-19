import {
  Printer,
  Database,
  Clock,
  Shield,
  FileText,
  Thermometer,
  Languages,
  Users,
  BarChart3,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: Printer,
    title: "One-Tap Label Printing",
    description:
      "Print food safety labels instantly. Select a product, tap print, and Cheftag generates a compliant label with expiry date, batch code, and all required information. No more marker on tape.",
    visual: "gradient-placeholder",
  },
  {
    icon: Database,
    title: "Product Database",
    description:
      "Build your product library once, print forever. Add items with name, category, default shelf life, and storage requirements. Cheftag remembers everything for next time.",
    visual: "gradient-placeholder",
  },
  {
    icon: Clock,
    title: "Expiration Tracking & Alerts",
    description:
      "Never miss an expiration again. Cheftag tracks every labeled item and sends alerts before products expire. Sort by urgency, see what's expiring today, this week, or this month.",
    visual: "gradient-placeholder",
  },
  {
    icon: Shield,
    title: "AI Inspection App",
    description:
      "Pass your health inspection with confidence. AI-generated checklists for opening procedures, cleaning schedules, temperature logs, and food safety protocols. One tap to generate your audit pack.",
    visual: "gradient-placeholder",
  },
  {
    icon: FileText,
    title: "Audit Pack Export",
    description:
      "Generate professional audit documentation in seconds. Export temperature logs, inspection checklists, and compliance reports as PDFs ready for your health inspector.",
    visual: "gradient-placeholder",
  },
  {
    icon: Thermometer,
    title: "Temperature Logging",
    description:
      "Built-in temperature check logging for walk-ins, prep tables, and hot holding. Record temps with a tap, auto-timestamped and stored for compliance records.",
    visual: "gradient-placeholder",
  },
  {
    icon: Languages,
    title: "Portuguese Interface",
    description:
      "Full Portuguese language support built for Brazilian operators. Navigate, label, and manage your kitchen in the language you think in.",
    visual: "gradient-placeholder",
  },
  {
    icon: Users,
    title: "Multi-User & Permissions",
    description:
      "Your whole team on the same page. Assign roles from manager to prep cook with different permission levels. Track who printed what and when.",
    visual: "gradient-placeholder",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "See your labeling trends, track waste patterns, and understand your inventory flow. Make data-driven decisions to reduce food cost.",
    visual: "gradient-placeholder",
  },
  {
    icon: MapPin,
    title: "Multi-Location Support",
    description:
      "Manage multiple restaurants from one dashboard. See all locations, compare performance, and push updates across your operation.",
    visual: "gradient-placeholder",
  },
];

export default function FeaturesPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold">
          Built for how kitchens actually work
        </h1>
        <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
          Every feature designed around the chaos of a busy restaurant. Fast,
          simple, compliant.
        </p>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <feature.icon className="w-12 h-12 text-accent mb-4" />
                <h2 className="text-2xl sm:text-3xl font-bold">{feature.title}</h2>
                <p className="mt-4 text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div
                className={`${
                  index % 2 === 1 ? "lg:order-1" : ""
                } h-64 lg:h-80 rounded-xl bg-gradient-to-br from-accent/20 via-border to-accent/10 border border-border flex items-center justify-center`}
              >
                <feature.icon className="w-16 h-16 text-muted/30" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 mt-24">
        <h2 className="text-2xl font-bold">Ready to see it in action?</h2>
        <p className="mt-2 text-muted">Book a demo and see Cheftag in your kitchen</p>
        <a
          href="/demo"
          className="inline-block mt-6 px-8 py-3 font-semibold bg-accent text-white rounded-lg hover:bg-accent/90 transition-all"
        >
          Book a Demo
        </a>
      </section>
    </div>
  );
}
