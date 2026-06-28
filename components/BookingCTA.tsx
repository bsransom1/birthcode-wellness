import Link from "next/link";

interface BookingCTAProps {
  variant?: "sidebar" | "inline";
  className?: string;
}

export default function BookingCTA({
  variant = "inline",
  className = "",
}: BookingCTAProps) {
  if (variant === "sidebar") {
    return (
      <aside
        className={`rounded border border-divider bg-sky p-6 ${className}`}
      >
        <p className="font-display text-2xl font-medium text-navy">
          Want your own Birthcode map?
        </p>
        <p className="mt-2 font-body text-sm font-normal text-slate">
          Book a consultation. I prepare your diagram before the call.
        </p>
        <Link href="/book" className="btn-primary mt-4 inline-flex w-full justify-center">
          Book a Consultation
        </Link>
      </aside>
    );
  }

  return (
    <div className={`text-center ${className}`}>
      <Link href="/book" className="btn-primary inline-flex w-full justify-center sm:w-auto">
        Book a Consultation
      </Link>
    </div>
  );
}
