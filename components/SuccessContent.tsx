"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import CalendlyEmbed from "@/components/CalendlyEmbed";

interface SuccessContentProps {
  sessionId?: string;
}

export default function SuccessContent({ sessionId }: SuccessContentProps) {
  const emailSent = useRef(false);

  useEffect(() => {
    if (!sessionId || emailSent.current) return;
    emailSent.current = true;

    fetch("/api/send-confirmation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    }).catch((err) => {
      console.error("Failed to send confirmation email:", err);
    });
  }, [sessionId]);

  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@mariyawellness.com";

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
        <div className="text-center">
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal/10"
            aria-hidden
          >
            <svg
              className="h-8 w-8 text-teal"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold text-navy">
            You&apos;re almost there.
          </h1>
          <p className="mt-4 font-body text-base font-normal leading-relaxed text-slate">
            Thank you for booking with Birthcode Wellness. A confirmation email
            is on its way with a link to schedule your call.
          </p>
          <p className="mt-4 font-body text-sm font-normal text-slate">
            Can&apos;t find it? Check spam or email{" "}
            <a href={`mailto:${contactEmail}`} className="text-teal hover:underline">
              {contactEmail}
            </a>
            .
          </p>
        </div>

        <div className="mt-12">
          <p className="mb-4 text-center font-body font-medium text-navy">
            Pick a time below:
          </p>
          <CalendlyEmbed />
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="btn-secondary">
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
