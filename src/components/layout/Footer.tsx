import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-orox-border py-12 text-sm text-orox-muted">
      <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-8 px-5 md:flex-row md:items-center">
        <div>
          <Link
            href="/"
            className="font-heading text-xl font-extrabold text-orox-text"
          >
            OR<span className="text-[#26E0C7]">o</span>X
          </Link>
          <p className="mt-1 text-xs text-orox-muted">
            A tiny desk buddy that actually feels.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/features" className="hover:text-orox-text transition-colors">
            Features
          </Link>
          <Link href="/how-it-works" className="hover:text-orox-text transition-colors">
            How it works
          </Link>
          <Link href="/app" className="hover:text-orox-text transition-colors">
            App
          </Link>
          <Link href="/about" className="hover:text-orox-text transition-colors">
            About
          </Link>
          <Link href="/blog" className="hover:text-orox-text transition-colors">
            Updates
          </Link>
          <Link href="/faq" className="hover:text-orox-text transition-colors">
            FAQ
          </Link>
          <Link href="/contact" className="hover:text-orox-text transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <Link href="/privacy" className="hover:text-orox-text transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-orox-text transition-colors">
            Terms
          </Link>
          <Link href="/cookies" className="hover:text-orox-text transition-colors">
            Cookies
          </Link>
          <span>© {new Date().getFullYear()} ORoX</span>
        </div>
      </div>
    </footer>
  );
}
