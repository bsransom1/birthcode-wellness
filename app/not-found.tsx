import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold text-navy">Page not found</h1>
        <p className="mt-4 font-body text-base font-normal text-slate">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn-primary mt-8 inline-flex">
          Return Home
        </Link>
      </div>
    </section>
  );
}
