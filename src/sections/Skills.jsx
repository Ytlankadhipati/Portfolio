import { useEffect, useRef } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import { skillGroups } from "../data/skills.js";
import { staggerReveal } from "../animations/scrollAnimations.js";
import { gsap } from "gsap";

function SkillCard({ group }) {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: px * 14,
      rotateX: -py * 14,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 800,
    });
  };

  const handleLeave = () => {
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="skill-reveal card-3d glass rounded-3xl p-7 hover:shadow-glow transition-shadow duration-500"
    >
      <div
        className={`inline-block px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider mb-6 bg-gradient-to-r ${group.accent} text-ink-950 font-semibold`}
      >
        {group.title}
      </div>

      <ul className="space-y-4">
        {group.items.map((item) => (
          <li key={item.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm text-ink-100">{item.name}</span>
              <span className="text-[11px] font-mono text-ink-400">
                {item.level}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-ink-700 overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${group.accent} skill-bar`}
                style={{ "--target-width": `${item.level}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = staggerReveal(".skill-reveal", { scope: sectionRef.current });

    const barCtx = gsap.context(() => {
      gsap.utils.toArray(".skill-bar").forEach((bar) => {
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: bar.style.getPropertyValue("--target-width"),
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      barCtx.revert();
    };
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I build with."
          description="A snapshot of the languages, frameworks and tools I reach for most — grouped by where they live in the stack."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
