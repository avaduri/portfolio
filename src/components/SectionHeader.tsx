interface Props {
  label?: string;    // small mono label above title, e.g. "01 —"
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeader({ label, title, subtitle, className = '' }: Props) {
  return (
    <div className={`mb-10 ${className}`}>
      {label && (
        <p className="font-mono text-xs text-accent mb-2 tracking-widest uppercase">{label}</p>
      )}
      <h2 className="font-display font-semibold text-2xl text-slate-900">{title}</h2>
      {subtitle && <p className="mt-2 text-slate-500 text-sm max-w-xl">{subtitle}</p>}
    </div>
  );
}
