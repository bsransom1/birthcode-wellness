import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-divider bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-medium text-navy">
              Birthcode Wellness
            </p>
            <p className="mt-1 font-body text-xs font-normal text-slate">
              RN · TCM · Birthcode Practitioner
            </p>
          </div>
          <nav className="flex flex-wrap gap-6">
            <Link href="/" className="text-link text-base">
              Home
            </Link>
            <Link href="/about" className="text-link text-base">
              About
            </Link>
            <Link href="/blog" className="text-link text-base">
              Blog
            </Link>
            <Link href="/contact" className="text-link text-base">
              Contact
            </Link>
            <Link href="/book" className="text-link text-base">
              Book Consultation
            </Link>
          </nav>
        </div>
        <div className="mt-8 border-t border-divider pt-8 text-center font-body text-sm font-normal text-slate">
          <p>© {new Date().getFullYear()} Birthcode Wellness. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
