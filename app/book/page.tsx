"use client";

import { useState } from "react";

export default function BookPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to start checkout");
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  }

  const included = [
    "Personal Birthcode health diagram",
    "60-minute consultation with Mariya",
    "Phytonutrient recommendations",
    "Energetic alignment guidance",
    "A practical plan for your case",
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-xl px-6 py-16 md:py-24">
        <h1 className="text-center font-display text-4xl font-semibold text-navy">
          Book Your Consultation
        </h1>
        <p className="mt-4 text-center font-body text-lg font-normal text-slate">
          Your $75 consultation includes a Birthcode health diagram prepared
          before our call.
        </p>

        <div className="mt-10 space-y-4 rounded border border-divider bg-mist p-8">
          {included.map((item) => (
            <p key={item} className="flex items-start gap-3 font-body text-base font-medium text-slate">
              <span className="mt-0.5 text-teal" aria-hidden>
                ✓
              </span>
              {item}
            </p>
          ))}
        </div>

        <p className="mt-8 text-center font-display text-2xl font-medium text-navy">
          $75
          <span className="ml-2 font-body text-base font-normal text-slate">
            one-time fee
          </span>
        </p>

        <button
          type="button"
          onClick={handleCheckout}
          disabled={loading}
          className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Redirecting to payment..." : "Proceed to Payment"}
        </button>

        {error && (
          <p className="mt-4 text-center font-body text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <div className="mt-8 space-y-3 text-center font-body text-sm font-normal text-slate">
          <p>Secure payment via Stripe</p>
          <p>Confirmation email sent after payment</p>
          <p>Calendly link included to schedule your call</p>
        </div>

        <p className="mt-8 text-center font-body text-xs font-normal text-slate">
          200+ clients guided · 27 years clinical experience · 3 integrated
          healing modalities
        </p>
      </div>
    </section>
  );
}
