export function PageHeader({
  eyebrow,
  title,
  chinese,
  devanagari,
  children,
}: {
  eyebrow: string;
  title: string;
  chinese?: string;
  devanagari?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-green-900 pt-36 pb-20 text-brand-cream-50 md:pt-44 md:pb-28">
      <div className="absolute inset-0 bg-noise opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,165,75,0.12),transparent_60%)]" />
      <div className="container-luxe relative text-center">
        <p className="eyebrow">
          <span className="mr-3 h-px w-8 bg-brand-gold inline-block align-middle" />
          {eyebrow}
          <span className="ml-3 h-px w-8 bg-brand-gold inline-block align-middle" />
        </p>
        {(chinese || devanagari) && (
          <div className="mt-5 flex items-baseline justify-center gap-4 flex-wrap">
            {devanagari && <span className="font-devanagari text-2xl text-brand-cream-50/70">{devanagari}</span>}
            {devanagari && chinese && <span className="h-6 w-px bg-brand-gold/40" />}
            {chinese && <span className="font-chinese text-3xl font-bold text-brand-gold">{chinese}</span>}
          </div>
        )}
        <h1 className="mt-4 font-display text-5xl leading-[0.95] md:text-7xl lg:text-8xl text-balance">
          {title}
        </h1>
        {children && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brand-cream-50/75 md:text-lg text-balance">
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
