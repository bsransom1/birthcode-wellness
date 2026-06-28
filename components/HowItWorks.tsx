const steps = [
  {
    numeral: "01",
    title: "Book & Pay",
    description:
      "Pay $75 to reserve your consultation. That confirms your spot and mine.",
  },
  {
    numeral: "02",
    title: "Your Birthcode Analysis",
    description:
      "Before we meet, I prepare your Birthcode health diagram from your birth data.",
  },
  {
    numeral: "03",
    title: "Your Roadmap",
    description:
      "On the call, we review your diagram, phytonutrient options, and a plan you can use right away.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-fade-white-sky section-home">
      <div className="relative mx-auto max-w-6xl px-6">
        <h2 className="max-w-[800px] font-display text-3xl font-semibold text-navy md:text-4xl">
          How It Works
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-16">
          {steps.map((step) => (
            <div key={step.title}>
              <p
                className="font-display text-[80px] font-normal leading-none text-teal/60"
                aria-hidden
              >
                {step.numeral}
              </p>
              <h3 className="mt-2 font-body text-lg font-medium text-navy">
                {step.title}
              </h3>
              <p className="mt-3 font-body text-base font-normal leading-relaxed text-slate">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
