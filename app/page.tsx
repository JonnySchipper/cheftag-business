import Link from "next/link";
import {
  CheckCircle,
  Printer,
  Clock,
  Shield,
  Users,
  Thermometer,
  Languages,
  BarChart3,
  MapPin,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: Printer,
    title: "Label Printing",
    description: "Print food safety labels in one tap. No more marker and tape.",
  },
  {
    icon: Clock,
    title: "Expiration Tracking",
    description: "Never miss a date again — automatic expiration reminders.",
  },
  {
    icon: Shield,
    title: "Inspection Ready",
    description: "One-click audit packs for health inspectors.",
  },
  {
    icon: Users,
    title: "Multi-User",
    description: "Your whole team on the same page.",
  },
  {
    icon: Thermometer,
    title: "Temperature Logging",
    description: "Built-in temp check logging for compliance.",
  },
  {
    icon: Languages,
    title: "Portuguese Support",
    description: "Full Portuguese interface — built for Brazilian operators.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tap a product",
    description: "Select from your product list",
  },
  {
    number: "02",
    title: "Print the label",
    description: "Cheftag prints instantly with expiry and batch code",
  },
  {
    number: "03",
    title: "Back to prep",
    description: "Chef is done in seconds, label is compliant",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1920&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.15,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in">
            The fastest way to label food so it{" "}
            <span className="text-accent">never expires</span> on the shelf.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted max-w-2xl mx-auto animate-fade-in-delay-1">
            Cheftag turns 60 seconds of labeling into one tap. Built for
            independent restaurants who need real food safety — not enterprise
            software.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-2">
            <Link
              href="/demo"
              className="px-8 py-4 text-lg font-semibold bg-accent text-white rounded-lg hover:bg-accent/90 transition-all hover:scale-105"
            >
              Start Free Trial
            </Link>
            <Link
              href="/demo"
              className="px-8 py-4 text-lg font-semibold border border-border text-foreground rounded-lg hover:border-accent hover:text-accent transition-all"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">How It Works</h2>
            <p className="mt-4 text-muted">Three steps to food safety compliance</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative p-8 border border-border rounded-xl bg-card"
              >
                <div className="text-6xl font-bold text-accent/20 absolute top-4 right-4">
                  {step.number}
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 border-y border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-muted mb-8">
            Trusted by independent restaurants across Florida
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="text-center p-8">
              <div className="text-5xl font-bold text-accent">1,300+</div>
              <p className="mt-2 text-muted">
                food safety violations in Florida restaurants last year — most
                from date marking
              </p>
            </div>
            <div className="text-center p-8">
              <div className="text-5xl font-bold text-accent">10 min</div>
              <p className="mt-2 text-muted">
                Cheftag customers save 10 minutes per day on labeling alone
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Everything you need to stay compliant
            </h2>
            <p className="mt-4 text-muted">
              Built for the reality of a busy kitchen
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 border border-border rounded-xl bg-card hover:border-accent/50 transition-colors"
              >
                <feature.icon className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 border-y border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl text-accent/30 mb-4">&ldquo;</div>
          <blockquote className="text-xl sm:text-2xl font-medium">
            We used to write expiration dates on tape. Now it&apos;s one tap.
            Our inspector actually complimented our system.
          </blockquote>
          <p className="mt-6 text-muted">
            — Chef, Brazilian restaurant in Orlando
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to fix your food safety labeling?
          </h2>
          <p className="mt-4 text-lg text-muted">
            Start your 60-day free trial. No credit card. No hardware required to
            start.
          </p>
          <Link
            href="/demo"
            className="inline-block mt-8 px-10 py-4 text-lg font-semibold bg-accent text-white rounded-lg hover:bg-accent/90 transition-all hover:scale-105"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </>
  );
}
