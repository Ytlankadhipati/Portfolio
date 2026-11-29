import { useEffect, useRef } from "react";
import { GraduationCap, Cog, Code2, Layers } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { staggerReveal } from "../animations/scrollAnimations.js";

const stats = [
  { label: "Projects Shipped", value: "5+", icon: Layers },
  { label: "Certifications", value: "2", icon: Code2 },
  { label: "Tools & Stacks", value: "18+", icon: Cog },
];

const background = [
  {
    icon: GraduationCap,
    title: "B.Tech, Computer Science Engineering",
    period: "2024 — Present · BBDNITM, Lucknow",
    text: "Currently pursuing a Computer Science Engineering degree, focused on full-stack web development, data structures, and applied programming.",
  },
  {
    icon: Cog,
    title: "Diploma in Mechanical Engineering",
    period: "2024 · Lucknow Polytechnic (BTEUP) · 69%",
    text: "Started with a diploma in Mechanical Engineering — the analytical and systems-thinking foundation that now shapes how I approach software architecture.",
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = staggerReveal(".about-reveal", { scope: sectionRef.current });
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="From mechanical systems to digital ones."
          description="A short introduction to who I am, where I started, and what I'm building toward."
        />

        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-start">
          {/* Personal intro card */}
          <div className="about-reveal glass-strong rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-violet-glow/20 blur-[80px] rounded-full" />
            <p className="relative text-lg sm:text-xl text-ink-100 leading-relaxed">
              I&apos;m{" "}
              <span className="text-gradient font-semibold">Ayush Awasthi</span>,
              an aspiring full-stack developer based in Lucknow, India,
              currently pursuing Computer Science Engineering. My path started
              in Mechanical Engineering, which taught me to think in systems
              before I ever wrote a line of code.
            </p>
            <p className="relative mt-5 text-ink-300 leading-relaxed">
              I build with Python, Flask, JavaScript, React, and the MERN stack —
              and I'm looking for internship or entry-level opportunities to
              help build scalable, secure web applications. I also hold a
              Google Cloud certification in Large Language Models and completed
              a 90-hour Full Stack Development training program.
            </p>

            <div className="relative mt-8 grid grid-cols-3 gap-4">
              {stats.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl glass p-4 flex flex-col items-start gap-2"
                >
                  <Icon size={18} className="text-cyan-glow" />
                  <span className="font-display text-2xl text-ink-50">
                    {value}
                  </span>
                  <span className="text-[11px] text-ink-400 leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Education / background layered cards */}
          <div className="flex flex-col gap-6">
            {background.map(({ icon: Icon, title, period, text }, i) => (
              <div
                key={title}
                className={`about-reveal glass rounded-3xl p-7 hover:border-violet-glow/50 transition-colors duration-300 ${
                  i === 1 ? "ml-0 sm:ml-8" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-violet-glow/30 to-cyan-glow/20 flex items-center justify-center">
                    <Icon size={20} className="text-ink-50" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-glow">
                      {period}
                    </span>
                    <h3 className="font-display text-xl text-ink-50 mt-1">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-300 leading-relaxed">
                      {text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
