import Link from "next/link";

export function Footer() {
  return (
    <footer className="pt-[30px] overflow-hidden border-t border-[rgba(255,255,255,0.09)]">
      <div className="mx-auto max-w-[1200px] px-[28px]">
        <div className="flex flex-wrap justify-between gap-4 text-[13px] text-[#8B8B92]">
          <span>© 2026 ORoX</span>
          <div className="flex flex-wrap gap-4">
            <Link href="/features" className="hover:text-[#F3F3F0] transition-colors">
              Features
            </Link>
            <Link href="/how-it-works" className="hover:text-[#F3F3F0] transition-colors">
              How it works
            </Link>
            <Link href="/app" className="hover:text-[#F3F3F0] transition-colors">
              App
            </Link>
            <Link href="/faq" className="hover:text-[#F3F3F0] transition-colors">
              FAQ
            </Link>
            <Link href="/privacy" className="hover:text-[#F3F3F0] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#F3F3F0] transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-[#F3F3F0] transition-colors">
              Contact
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="font-semibold text-[clamp(110px,26vw,380px)] tracking-[-0.07em] leading-[0.78] mt-[30px] text-[rgba(255,255,255,0.043)] translate-y-[14%] text-center select-none"
        >
          ORoX
        </div>
      </div>
    </footer>
  );
}
