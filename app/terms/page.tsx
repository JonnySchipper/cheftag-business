import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="pt-24 pb-16">
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold">Terms of Service</h1>
        <p className="mt-4 text-muted">Last updated: April 2026</p>
      </section>

      <section className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-invert prose-sm max-w-none space-y-6 text-muted">
          <h2 className="text-xl font-semibold text-foreground">Service Description</h2>
          <p>
            Cheftag Solutions provides a food safety labeling and expiration tracking service
            for restaurants. Cheftag helps operators manage product labels, track expiration
            dates, generate inspection documentation, and maintain compliance records. The
            service is provided &ldquo;as is&rdquo; and we reserve the right to modify or discontinue
            features at any time.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Account Terms</h2>
          <p>
            To use Cheftag, you must create an account with accurate information. You are
            responsible for maintaining the security of your account credentials and for all
            activity that occurs under your account. You must be at least 16 years old to
            create an account. You are responsible for ensuring that your use of Cheftag
            complies with all applicable food safety regulations in your jurisdiction.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Acceptable Use</h2>
          <p>
            You may use Cheftag only for lawful purposes and in accordance with these terms.
            You agree not to: (a) use Cheftag in any way that violates applicable laws; (b)
            attempt to gain unauthorized access to any systems or data; (c) use Cheftag to
            generate false or misleading documentation; (d) resell or redistribute the
            service without our written permission.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Intellectual Property</h2>
          <p>
            Cheftag Solutions retains all rights to the Cheftag service, including the
            software, design, trademarks, and content. You retain rights to your data — you
            grant Cheftag a limited license to use your data solely to provide the service to
            you. The Cheftag name and logo are trademarks of Cheftag Solutions and may not be
            used without permission.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Fees and Payment</h2>
          <p>
            Cheftag offers a free tier and paid subscriptions. Paid plans are billed monthly
            or annually in advance. All fees are non-refundable except as required by law.
            We reserve the right to change pricing with 30 days notice prior to your next
            billing cycle.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Limitation of Liability</h2>
          <p>
            Cheftag Solutions shall not be liable for any indirect, incidental, special,
            consequential, or punitive damages resulting from your use of or inability to use
            the service. Our total liability shall not exceed the amount you paid us in the
            twelve months preceding the claim. Cheftag is a tool to assist with food safety
            compliance — you remain responsible for ensuring your kitchen meets all applicable
            regulations.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Termination</h2>
          <p>
            You may cancel your subscription at any time through your account settings.
            We may suspend or terminate your access to Cheftag if you violate these terms or
            engage in fraudulent or illegal activity. Upon termination, your data will be
            retained for 30 days before permanent deletion.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Modifications to Terms</h2>
          <p>
            We may modify these terms at any time. We will notify you of material changes via
            email or through the service. Continued use of Cheftag after changes constitutes
            acceptance of the modified terms.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of the
            State of Florida, USA, without regard to its conflict of law provisions. Any
            disputes arising from these terms shall be resolved in the courts of Citrus
            Ridge, Florida.
          </p>

          <h2 className="text-xl font-semibold text-foreground">Contact</h2>
          <p>
            If you have questions about these terms, please contact us at{" "}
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
