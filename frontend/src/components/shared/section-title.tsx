interface SectionTitleProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionTitle({ title, subtitle, eyebrow, center, light }: SectionTitleProps) {
  return (
    <div className={center ? 'mx-auto max-w-180 text-center' : 'max-w-180'}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-bold tracking-[0.2em] uppercase ${light ? 'text-mint-300' : 'text-leaf-600'}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-editorial font-bold text-3xl leading-tight sm:text-[44px] ${light ? 'text-white' : 'text-navy-950'}`}
      >
        {title}
      </h2>
      <span className={`mt-4 block h-0.5 w-12 bg-leaf-600 ${center ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`mt-5 leading-7 ${light ? 'text-ice-100' : 'text-slate-600'}`}>{subtitle}</p>
      )}
    </div>
  );
}
