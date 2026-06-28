import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Birthcode Wellness | Decode Your Health Blueprint",
    template: "%s | Birthcode Wellness",
  },
  description:
    "Registered nurse with 27 years of experience. Western medicine, TCM, and Birthcode analysis at Birthcode Wellness.",
  openGraph: {
    title: "Birthcode Wellness | Decode Your Health Blueprint",
    description:
      "Nursing, TCM, and Birthcode analysis to find what is driving your symptoms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
