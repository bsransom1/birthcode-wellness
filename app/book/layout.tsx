import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Your Consultation",
  description:
    "Book a $75 consultation with Birthcode Wellness. Includes a Birthcode health diagram and a 60-minute session.",
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
