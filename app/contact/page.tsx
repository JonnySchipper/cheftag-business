"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function ContactPage() {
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
      console.error("Contact form error:", error);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
          <h1 className="text-3xl font-bold">Message Sent!</h1>
          <p className="mt-4 text-muted">
            Thanks for reaching out. We&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold">Contact Us</h1>
        <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
          Have questions? We&apos;d love to hear from you.
        </p>
      </section>

      {/* Contact Info */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border border-border rounded-xl bg-card">
            <h3 className="font-semibold mb-2">Email</h3>
            <a
              href="mailto:jonny@cheftagsolutions.com"
              className="text-accent hover:text-accent/80 transition-colors"
            >
              jonny@cheftagsolutions.com
            </a>
          </div>
          <div className="p-6 border border-border rounded-xl bg-card">
            <h3 className="font-semibold mb-2">Location</h3>
            <p className="text-muted">Citrus Ridge, Florida</p>
          </div>
          <div className="p-6 border border-border rounded-xl bg-card">
            <h3 className="font-semibold mb-2">Response Time</h3>
            <p className="text-muted">Within 24 hours</p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
              placeholder="Your name"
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
              placeholder="Your restaurant"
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
              placeholder="you@example.com"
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
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent transition-colors resize-none"
              placeholder="How can we help?"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 font-semibold bg-accent text-white rounded-lg hover:bg-accent/90 transition-all disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>
    </div>
  );
}
