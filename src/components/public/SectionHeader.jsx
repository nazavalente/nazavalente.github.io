export function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="section-kicker mb-3">{eyebrow}</p>}
      <h2 className="display-title">{title}</h2>
      {description && <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300">{description}</p>}
    </div>
  );
}
