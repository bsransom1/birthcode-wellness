import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions before booking? Contact Birthcode Wellness.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
