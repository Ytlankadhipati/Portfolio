export default function FloatingOrbs({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-violet-glow/20 blur-[110px] animate-float" />
      <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-cyan-glow/15 blur-[130px] animate-float-delay" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-amber-glow/10 blur-[100px] animate-float" />
    </div>
  );
}
