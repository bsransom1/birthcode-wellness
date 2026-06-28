export default function TestimonialCard({
  name,
  quote,
  accent = false,
}: {
  name: string;
  quote: string;
  accent?: boolean;
}) {
  return (
    <blockquote
      className={`relative overflow-hidden p-8 ${
        accent ? "bg-mist" : "bg-white"
      }`}
    >
      <span
        className="pointer-events-none absolute -left-1 top-0 font-display text-[120px] font-normal leading-none text-teal/[0.15]"
        aria-hidden
      >
        &ldquo;
      </span>
      <p className="relative font-display text-base font-normal italic leading-relaxed text-navy md:text-lg">
        {quote}
      </p>
      <footer className="relative mt-6">
        <p className="font-body text-base font-medium text-navy">{name}</p>
      </footer>
    </blockquote>
  );
}

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah M.",
      quote:
        "I had chased symptoms for years. Mariya's Birthcode work explained what was going on. Her protocol helped within weeks.",
    },
    {
      name: "James T.",
      quote:
        "She brings real nursing experience and TCM training. She explains what your body is doing instead of giving you a generic list.",
    },
    {
      name: "Elena R.",
      quote:
        "I did not expect much from another consultation. The diagram gave me a clear plan for the first time.",
    },
  ];

  return (
    <section className="relative bg-fade-sky-white section-home">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="max-w-[800px] font-display text-3xl font-semibold text-navy md:text-4xl">
          What clients are saying
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <TestimonialCard key={t.name} {...t} accent={index === 1} />
          ))}
        </div>

        <p className="mt-12 text-center font-body text-sm font-normal text-slate">
          200+ clients guided · 27 years clinical experience · 3 integrated healing
          modalities
        </p>
      </div>
    </section>
  );
}
