import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import ThreePillars from "@/components/ThreePillars";
import HowItWorks from "@/components/HowItWorks";
import { TestimonialsSection } from "@/components/TestimonialCard";
import CTABanner from "@/components/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ThreePillars />

      <section className="relative bg-fade-mist-white section-home">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            <blockquote className="relative font-display text-4xl font-normal italic leading-loose text-navy md:text-5xl">
              <span
                className="absolute -left-4 top-0 font-display text-6xl font-normal not-italic leading-none text-teal/20"
                aria-hidden
              >
                &ldquo;
              </span>
              <span className="relative">
                The body is built to recover. It just needs the right map.
              </span>
              <footer className="mt-6 border-l-2 border-teal pl-4 font-display text-lg font-normal italic text-slate">
                Mariya
              </footer>
            </blockquote>
            <div>
              <p className="font-body text-base font-normal leading-relaxed text-slate">
                After shoulder and back injuries and a follicular lymphoma
                diagnosis, Mariya rebuilt her health and developed the approach
                she uses with clients today.
              </p>
              <p className="mt-4 font-body text-base font-normal leading-relaxed text-slate">
                She now works with people who have tried conventional care and
                still do not have clear answers.
              </p>
              <Link href="/about" className="text-link mt-6 inline-block">
                Read Mariya&apos;s story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <TestimonialsSection />
      <CTABanner />
    </>
  );
}
