export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`reveal flex flex-col ${alignment} max-w-2xl mb-16`}>
      <span className="eyebrow text-xs font-mono uppercase text-cyan-glow mb-4">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] text-ink-50">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-ink-300 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
