export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-obsidian-950 text-ivory">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_50%_0%,rgb(154_27_43/0.35),transparent_70%)]"
      />
      <div className="mx-auto max-w-3xl px-6 pt-24 pb-20 text-center">
        <div className="rule-gold mx-auto mb-8 w-24" />
        <h1 className="text-gold-foil text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ivory/65">{subtitle}</p>}
      </div>
      <div className="rule-gold" />
    </section>
  );
}
