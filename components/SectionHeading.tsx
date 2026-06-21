type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
};

export default function SectionHeading({ eyebrow, title, subtitle, light }: Props) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span
        className={`text-sm font-bold uppercase tracking-wide ${
          light ? "text-accent-400" : "text-brand-600"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-balance text-lg ${light ? "text-white/85" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
