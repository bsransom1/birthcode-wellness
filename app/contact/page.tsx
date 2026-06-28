"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong"
      );
    }
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-xl px-6 py-16 md:py-24">
        <h1 className="font-display text-4xl font-semibold text-navy md:text-5xl">
          Get in Touch
        </h1>
        <p className="mt-4 font-body text-xl font-normal text-slate">
          Questions before you book? Send a message.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <div>
            <label htmlFor="name" className="block font-body text-sm font-medium text-navy">
              Name <span className="text-teal">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="mt-2 w-full rounded border border-divider px-4 py-3 font-body text-base text-slate focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-body text-sm font-medium text-navy">
              Email <span className="text-teal">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="mt-2 w-full rounded border border-divider px-4 py-3 font-body text-base text-slate focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
            />
          </div>
          <div>
            <label htmlFor="message" className="block font-body text-sm font-medium text-navy">
              Message <span className="text-teal">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="mt-2 w-full rounded border border-divider px-4 py-3 font-body text-base text-slate focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? "Sending..." : "Send Message"}
          </button>
        </form>

        {status === "success" && (
          <p className="mt-4 font-body text-sm text-teal" role="status">
            Thank you. Your message was sent.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 font-body text-sm text-red-600" role="alert">
            {errorMessage}
          </p>
        )}

        <div className="mt-16 border-t border-divider pt-12 text-center">
          <p className="font-display text-xl font-medium text-navy">Ready to book?</p>
          <Link href="/book" className="btn-primary mt-4 inline-flex w-full justify-center sm:w-auto">
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
