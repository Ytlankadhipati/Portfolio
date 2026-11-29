import { useEffect, useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data/projects.js";
import { staggerReveal } from "../animations/scrollAnimations.js";
import { gsap } from "gsap";

function ProjectCard({ project, reverse }) {
  const cardRef = useRef(null);
  const mockRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      y: -8,
      rotateX: -py * 6,
      rotateY: px * 6,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1000,
    });
    gsap.to(mockRef.current, {
      scale: 1.06,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "power3.out",
    });
    gsap.to(mockRef.current, { scale: 1, duration: 0.7, ease: "power3.out" });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`project-reveal card-3d group relative grid lg:grid-cols-2 gap-0 rounded-[2rem] glass-strong overflow-hidden ${project.glow} hover:shadow-[0_40px_100px_-30px_rgba(139,92,246,0.35)] transition-shadow duration-500`}
    >
      {/* Visual side */}
      <div
        className={`relative min-h-[280px] p-8 flex items-center justify-center overflow-hidden bg-gradient-to-br ${project.color} ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <div
          ref={mockRef}
          className="relative w-full max-w-xs aspect-[4/3] rounded-2xl glass shadow-card p-5 flex flex-col justify-between"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-glow/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <div className="space-y-2">
            <div className="h-2.5 w-2/3 rounded-full bg-ink-50/20" />
            <div className="h-2.5 w-1/2 rounded-full bg-ink-50/10" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-14 rounded-lg bg-ink-50/10" />
            <div className="h-14 rounded-lg bg-ink-50/15" />
            <div className="h-14 rounded-lg bg-ink-50/10" />
          </div>
        </div>
        <span className="absolute top-6 right-6 font-mono text-6xl font-bold text-ink-50/10 select-none">
          {project.index}
        </span>
      </div>

      {/* Content side */}
      <div className="relative p-8 sm:p-10 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-glow">
            {project.tagline}
          </span>
          <span className="font-mono text-[11px] text-ink-500">
            · {project.year}
          </span>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl text-ink-50 mb-4">
          {project.name}
        </h3>
        <p className="text-ink-300 leading-relaxed mb-6">
          {project.description}
        </p>

        <ul className="grid sm:grid-cols-2 gap-2.5 mb-6">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="text-sm text-ink-200 flex items-start gap-2"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-glow shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.stack.map((s) => (
            <span
              key={s}
              className="text-[11px] font-mono px-3 py-1 rounded-full glass text-ink-300"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="inline-flex items-center gap-2 text-sm text-ink-50 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow text-ink-950 font-medium hover:shadow-glow transition-shadow"
            >
              View Project <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-ink-500 px-5 py-2.5 rounded-full glass cursor-default">
              Live link coming soon
            </span>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="inline-flex items-center gap-2 text-sm text-ink-300 hover:text-white transition-colors"
            >
              <Github size={16} /> Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = staggerReveal(".project-reveal", {
      scope: sectionRef.current,
      y: 80,
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-32 px-6 perspective-container"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects that shipped."
          description="A closer look at two products I designed and built end-to-end — from data model to deployed UI."
        />

        <div className="flex flex-col gap-10">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
