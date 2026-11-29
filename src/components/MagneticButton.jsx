import useMagnetic from "../animations/useMagnetic.js";

/**
 * Premium magnetic button. Pass `as="a"` + href to render as a link.
 */
export default function MagneticButton({
  children,
  variant = "primary",
  className = "",
  as: Tag = "button",
  ...props
}) {
  const { ref, handleMouseMove, handleMouseLeave } = useMagnetic(0.3);

  const base =
    "relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm tracking-wide transition-colors duration-300 overflow-hidden";

  const variants = {
    primary:
      "bg-gradient-to-r from-violet-glow to-cyan-glow text-ink-950 shadow-glow hover:shadow-glow-cyan",
    ghost:
      "glass text-ink-50 hover:border-violet-glow/60 hover:text-white",
  };

  return (
    <span
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <Tag
        ref={ref}
        data-cursor="hover"
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </Tag>
    </span>
  );
}
