import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#D8E8EF] bg-fade-white-mist">
      <span
        className="pointer-events-none absolute -left-8 top-1/2 z-0 hidden -translate-y-1/2 select-none font-display text-[min(400px,40vw)] font-normal leading-none text-navy/[0.03] lg:block"
        aria-hidden
      >
        B
      </span>

      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-center px-6 py-10 md:py-14">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1fr_min(36vw,380px)] lg:gap-0">
          <div className="relative z-10 order-1 flex max-w-xl flex-col justify-center lg:max-w-none lg:py-12 lg:pr-12">
            <p className="eyebrow mb-4">Your Health Blueprint</p>
            <h1 className="font-display text-5xl font-semibold leading-tight text-navy md:text-6xl lg:text-7xl">
              Your body already knows how to heal.
            </h1>
            <p className="mt-6 font-body text-lg font-normal leading-relaxed text-slate md:text-xl">
              27 years as a registered nurse. Traditional Chinese Medicine and
              Aleksandrov&apos;s Birthcode analysis. I help you find what is
              actually driving your symptoms.
            </p>
            <Link
              href="/book"
              className="btn-primary-lg mt-8 inline-flex w-full justify-center sm:w-auto"
            >
              Book a Consultation
            </Link>
          </div>

          <div className="order-2 relative mx-auto w-full max-w-[75%] overflow-hidden rounded-lg bg-mist sm:max-w-xs lg:mx-0 lg:max-w-none lg:justify-self-end">
            <div className="relative h-full min-h-[360px] w-full lg:min-h-[460px]">
              <Image
                src="/images/mariya-headshot.png"
                alt="Mariya, RN and Birthcode practitioner at Birthcode Wellness"
                width={380}
                height={475}
                className="h-full w-full object-cover object-[center_top]"
                priority
                sizes="(max-width: 640px) 75vw, (max-width: 1024px) 320px, 36vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
