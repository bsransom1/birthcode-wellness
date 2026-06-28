import type { Metadata } from "next";
import Image from "next/image";
import BookingCTA from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "About Mariya",
  description:
    "Mariya is a registered nurse with 27 years of clinical experience. She combines Western medicine, TCM, and Birthcode analysis at Birthcode Wellness.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-fade-white-mist">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          <h1 className="text-center font-display text-4xl font-semibold text-navy">
            About Mariya
          </h1>

          <div className="mx-auto mt-10 max-w-[700px] space-y-6 font-body text-base font-normal leading-relaxed text-slate">
            <p>
              I have wanted to help people heal for as long as I can remember.
              After 27 years as an RN in the ICU, high-risk obstetrics, labor
              and delivery, and home care, I kept running into the same problem:
              we treated symptoms without finding the root cause.
            </p>
            <p>
              My own injuries and a follicular lymphoma diagnosis pushed me to
              look beyond standard protocols. That search led me to Traditional
              Chinese Medicine and Aleksandrov&apos;s Numeric Psychoanalysis. I
              saw that the body recovers well when you work with its pattern,
              not against it.
            </p>
            <p>
              Today I combine nursing, TCM, and your Birthcode diagram to build
              a plan that fits your physiology. I have worked with more than 200
              clients, and the work still starts with one question: what is
              actually causing this?
            </p>
            <p>
              If you are tired of guessing, book a consultation. We will build a
              map for your body and go from there.
            </p>
          </div>

          <div className="mx-auto mt-12 w-[85%] max-w-[280px] sm:w-[45%]">
            <div className="overflow-hidden rounded-lg bg-[#F5F3F0]">
              <Image
                src="/images/mariya-headshot.png"
                alt="Mariya, wellness consultant and registered nurse at Birthcode Wellness"
                width={560}
                height={700}
                className="aspect-[4/5] h-auto w-full object-cover object-[center_top]"
                priority
                sizes="(max-width: 640px) 85vw, 45vw"
              />
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-[700px] rounded border border-divider bg-white/80 p-8">
            <h2 className="font-body text-xl font-medium text-navy">
              Credentials
            </h2>
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-body text-base font-medium text-navy">
                  Registered Nurse (RN), 27 years
                </h3>
                <p className="mt-1 font-body text-base font-normal leading-relaxed text-slate">
                  ICU, high-risk obstetrics, labor and delivery, home care
                </p>
              </div>
              <div className="border-t border-divider pt-6">
                <h3 className="font-body text-base font-medium text-navy">
                  Traditional Chinese Medicine Practitioner
                </h3>
                <p className="mt-1 font-body text-base font-normal leading-relaxed text-slate">
                  Energetic assessment and treatment protocols
                </p>
              </div>
              <div className="border-t border-divider pt-6">
                <h3 className="font-body text-base font-medium text-navy">
                  Aleksandrov&apos;s Numeric Psychoanalysis
                </h3>
                <p className="mt-1 font-body text-base font-normal leading-relaxed text-slate">
                  Certified practitioner of the Birthcode health diagram system
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-divider bg-fade-sky-white">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="font-display text-3xl font-semibold text-navy">
            Ready to work together?
          </h2>
          <BookingCTA className="mt-8" />
        </div>
      </section>
    </>
  );
}
