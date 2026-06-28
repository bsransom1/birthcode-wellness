"use client";

import { useEffect } from "react";

// Calendly event: "Wellness Consultation with Mariya — Birthcode Wellness"
export default function CalendlyEmbed() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const calendlyUrl =
    process.env.NEXT_PUBLIC_CALENDLY_LINK ||
    "https://calendly.com/your-username/consultation";

  return (
    <div
      className="calendly-inline-widget overflow-hidden rounded border border-divider"
      data-url={`${calendlyUrl}?hide_gdpr_banner=1&primary_color=2A9D8F`}
      style={{ minWidth: "320px", height: "700px" }}
    />
  );
}
