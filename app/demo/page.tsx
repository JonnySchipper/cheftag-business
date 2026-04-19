"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      restaurant: formData.get("restaurant"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      locations: formData.get("locations"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch (error) {
      console.error("Demo form error:", error);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
          <h1 className="text-3xl font-bold">Thanks!</h1>
          <p className="mt-4 text-muted">
            We&apos;ll be in touch within 24 hours to schedule your demo.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold">Book a Demo</h1>
        <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
          See Cheftag in action. We&apos;ll show you how it works in your kitchen,
          your way.
        </p>
      </section>

      {/* Form */}
      <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
              placeholder="Maria Silva"
            />
          </div>

          <div>
            <label htmlFor="restaurant" className="block text-sm font-medium mb-2">
              Restaurant Name
            </label>
            <input
              type="text"
              id="restaurant"
              name="restaurant"
              required
              className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
              placeholder="Pizzaria do Bairro"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
              placeholder="maria@pizzariadobairro.com"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-2">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
              placeholder="(407) 555-0123"
            />
          </div>

          <div>
            <label htmlFor="locations" className="block text-sm font-medium mb-2">
              Number of Locations
            </label>
            <select
              id="locations"
              name="locations"
              required
              className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
            >
              <option value="1">1 location</option>
              <option value="2-5">2-5 locations</option>
              <option value="6-10">6-10 locations</option>
              <option value="10+">10+ locations</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors resize-none"
              placeholder="Tell us about your kitchen setup or specific needs..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 font-semibold bg-accent text-white rounded-lg hover:bg-accent/90 transition-all disabled:opacity-50"
          >
            {loading ? "Sending..." : "Book My Demo"}
          </button>
        </form>
      </section>
    </div>
  );
}
