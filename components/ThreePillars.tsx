const pillars = [
  {
    numeral: "01",
    title: "Western Nursing Precision",
    description:
      "27 years in the ICU, high-risk obstetrics, labor and delivery, and home care. That training shapes how I read your history, your labs, and your symptoms.",
  },
  {
    numeral: "02",
    title: "Traditional Chinese Medicine",
    description:
      "TCM looks at the body as one connected system. It focuses on patterns, not a list of separate complaints.",
  },
  {
    numeral: "03",
    title: "Aleksandrov's Birthcode System",
    description:
      "Your Birthcode maps the energetic pattern you were born with. It shows where your body needs support right now.",
  },
];

export default function ThreePillars() {
  return (
    <section className="relative bg-fade-mist-white section-home">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-3xl font-semibold leading-snug text-navy md:text-4xl">
            <span className="block text-balance md:whitespace-nowrap">
              Most treatments ask &ldquo;what are your&nbsp;symptoms?&rdquo;
            </span>
            <span
              className="mx-auto my-4 block h-0.5 w-10 bg-teal"
              aria-hidden
            />
            <span className="block text-balance text-teal">
              We ask &ldquo;what is the root cause?&rdquo;
            </span>
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="border-t-[3px] border-teal bg-white px-10 pb-10 pt-8"
            >
              <p className="font-body text-xs font-medium tracking-widest text-teal">
                {pillar.numeral}
              </p>
              <h3 className="mt-3 font-display text-2xl font-medium text-navy">
                {pillar.title}
              </h3>
              <p className="mt-4 font-body text-base font-normal leading-relaxed text-slate">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
