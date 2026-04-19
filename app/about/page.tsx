import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl font-bold">About Cheftag Solutions</h1>
        <p className="mt-6 text-lg text-muted leading-relaxed">
          Built by Jonny Schipper, a Florida-based founder who watched
          restaurants struggle with food safety compliance every day.
        </p>
      </section>

      {/* Story */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                After watching independent operators get hit with fines for
                simple date marking violations, we built Cheftag to solve the
                problem that paper and tape never could.
              </p>
              <p>
                We saw restaurants struggling with the same basic task — knowing
                when food expires — and spending hours every week trying to
                manage it with sticky notes, markers, and memory.
              </p>
              <p>
                Cheftag is the tool we wished existed: fast enough for a busy
                kitchen, simple enough for any operator, and affordable enough
                that it makes sense for independent restaurants, not just chains.
              </p>
            </div>
          </div>
          <div className="h-80 rounded-xl bg-gradient-to-br from-accent/20 via-border to-accent/10 border border-border" />
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-xl text-muted leading-relaxed">
            We believe every restaurant — not just the chains — deserves a tool
            that makes food safety simple, fast, and affordable.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted mb-6">
            Interested in Cheftag or have questions? We&apos;d love to hear from
            you.
          </p>
          <a
            href="mailto:jonny@cheftagsolutions.com"
            className="text-accent hover:text-accent/80 transition-colors"
          >
            jonny@cheftagsolutions.com
          </a>
          <div className="mt-8">
            <Link
              href="/demo"
              className="px-6 py-3 font-semibold bg-accent text-white rounded-lg hover:bg-accent/90 transition-all"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
