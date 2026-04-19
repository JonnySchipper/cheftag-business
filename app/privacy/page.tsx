import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16">
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-4 text-muted">Last updated: April 2026</p>
      </section>

      <section className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-invert prose-sm max-w-none space-y-6 text-muted">
          <h2 className="text-xl font-semibold text-foreground">Data We Collect</h2>
          <p>
            When you sign up for Cheftag, we collect information you provide directly:
            your name, email address, restaurant name, phone number, and any information
            you add to your product database. We also collect usage data including login
            timestamps, label printing history, and feature usage patterns to improve our
            service.
          </p>

          <h2 className="text-xl font-semibold text-foreground">How We Use Your Data</h2>
          <p>
            We use your data to provide, maintain, and improve Cheftag. This includes
            generating labels, sending expiration reminders, creating audit reports, and
            providing customer support. We also use anonymized, aggregated data to
            understand usage patterns and improve the product for all users.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Data Storage and Security</h2>
          <p>
            Your data is stored securely in our cloud infrastructure. We use industry-standard
            encryption for data in transit and at rest. Your data is yours — you can export
            or delete it at any time by contacting us at jonny@cheftagsolutions.com.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
          <p>
            We use essential cookies for authentication and service functionality. We also use
            Google Analytics to understand how visitors use our site — this collects anonymous
            usage data like pages visited and time on site. You can opt out of analytics cookies
            by contacting us.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Third-Party Services</h2>
          <p>
            Cheftag uses the following third-party services: Supabase for database and
            authentication, Vercel for hosting and deployment, and Stripe for payment
            processing (when you upgrade to a paid plan). Each of these services has their
            own privacy policies governing how they handle your data.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal data at any time.
            You can export all your data through the app settings or by contacting us. If you
            have questions about how we handle your data, please reach out to
            jonny@cheftagsolutions.com.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Data Retention</h2>
          <p>
            We retain your data for as long as your account is active. If you delete your
            account, we will delete your data within 30 days, except where retention is
            required by law (such as for tax records or legal compliance).
          </p>

          <h2 className="text-xl font-semibold text-foreground">Children&apos;s Privacy</h2>
          <p>
            Cheftag is not intended for use by individuals under the age of 16. We do not
            knowingly collect data from children.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of any
            material changes by posting the new policy on this page and updating the &ldquo;Last
            updated&rdquo; date.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Contact</h2>
          <p>
            If you have questions about this privacy policy or our data practices, please
            contact us at{" "}
            <a href="mailto:jonny@cheftagsolutions.com" className="text-accent">
              jonny@cheftagsolutions.com
            </a>
            .
          </p>
        </div>
      </section>

      <section className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Link href="/demo" className="text-accent hover:text-accent/80">
          Try Cheftag Free →
        </Link>
      </section>
    </div>
  );
}
