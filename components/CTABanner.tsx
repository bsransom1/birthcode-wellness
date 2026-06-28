import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-fade-white-navy">
      <div
        className="pointer-events-none absolute inset-0 bg-fade-navy-deep opacity-90"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-teal/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl px-6 section-home text-center">
        <h2 className="font-display text-3xl font-semibold text-white md:text-5xl">
          Stop guessing about your health.
        </h2>
        <p className="mx-auto mt-6 max-w-xl font-body text-xl font-normal text-sky/90">
          Book a consultation. We will map your Birthcode and walk through what
          it means for you.
        </p>
        <Link href="/book" className="btn-primary-lg mt-8 inline-flex w-full justify-center sm:w-auto">
          Book a Consultation
        </Link>
      </div>
    </section>
  );
}
