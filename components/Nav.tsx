import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-divider bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group shrink-0">
          <span className="font-display text-2xl font-medium text-navy">
            Birthcode Wellness
          </span>
          <span className="mt-0.5 block font-body text-xs font-normal text-slate">
            RN · TCM · Birthcode Practitioner
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="font-body text-base font-medium text-navy transition-colors hover:text-teal">
            Home
          </Link>
          <Link href="/about" className="font-body text-base font-medium text-navy transition-colors hover:text-teal">
            About
          </Link>
          <Link href="/blog" className="font-body text-base font-medium text-navy transition-colors hover:text-teal">
            Blog
          </Link>
          <Link href="/contact" className="font-body text-base font-medium text-navy transition-colors hover:text-teal">
            Contact
          </Link>
        </div>

        <Link href="/book" className="btn-primary hidden md:inline-flex">
          Book a Consultation
        </Link>

        <MobileNav />
      </nav>
    </header>
  );
}

function MobileNav() {
  return (
    <details className="relative md:hidden">
      <summary className="cursor-pointer list-none p-2 [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Open menu</span>
        <svg
          className="h-6 w-6 text-navy"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </summary>
      <div className="fixed inset-0 top-[73px] z-40 flex flex-col bg-white px-6 py-8">
        <Link href="/" className="border-b border-divider py-4 font-body text-base font-medium text-navy">
          Home
        </Link>
        <Link href="/about" className="border-b border-divider py-4 font-body text-base font-medium text-navy">
          About
        </Link>
        <Link href="/blog" className="border-b border-divider py-4 font-body text-base font-medium text-navy">
          Blog
        </Link>
        <Link href="/contact" className="border-b border-divider py-4 font-body text-base font-medium text-navy">
          Contact
        </Link>
        <Link href="/book" className="btn-primary mt-8 w-full text-center">
          Book a Consultation
        </Link>
      </div>
    </details>
  );
}
