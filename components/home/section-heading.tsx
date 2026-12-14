type SectionHeadingProps = {
  id: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  id,
  label,
  title,
  description,
  className = "mb-12",
}: SectionHeadingProps) {
  return (
    <div className={`text-center ${className}`}>
      <span className="text-primary-400 text-sm font-semibold uppercase tracking-widest">
        {label}
      </span>
      <h2
        id={id}
        className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4"
      >
        {title}
      </h2>
      {description && (
        <p className="text-ink-300 max-w-xl mx-auto">{description}</p>
      )}
    </div>
  );
}
