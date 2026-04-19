import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl">🏷️</span>
              <span className="font-semibold">Cheftag Solutions</span>
            </Link>
            <p className="text-sm text-muted">
              © {currentYear} Cheftag Solutions. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <Link
              href="/privacy"
              className="text-muted hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-muted hover:text-foreground transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/contact"
              className="text-muted hover:text-foreground transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Email */}
          <div className="text-sm text-muted">
            <a
              href="mailto:jonny@cheftagsolutions.com"
              className="hover:text-foreground transition-colors"
            >
              jonny@cheftagsolutions.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
