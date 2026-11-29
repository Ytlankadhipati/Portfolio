import { useEffect, useRef } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import { experience } from "../data/experience.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const typeColors = {
  Education: "text-violet-glow",
  Training: "text-cyan-glow",
  Workshop: "text-amber-glow",
  Internship: "text-emerald-400",
  Certification: "text-fuchsia-400",
  Achievement: "text-amber-glow",
  "Work Experience": "text-emerald-400",
};

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-track",
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray(".timeline-item").forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative py-32 px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Journey"
          title="Education, training, certifications & achievements."
          description="Milestones and credentials that shaped how I learn, build, and ship."
          align="center"
        />

        <div className="timeline-track relative mt-4">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-ink-700 hidden sm:block" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-glow via-cyan-glow to-transparent timeline-progress hidden sm:block" />

          <div className="absolute left-0 sm:hidden top-0 bottom-0 w-px bg-ink-700" />

          <div className="flex flex-col gap-10">
            {experience.map((item, i) => (
              <div
                key={item.title}
                className={`timeline-item relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0 pl-8 sm:pl-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div
                  className={`sm:w-1/2 ${
                    i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:pl-10"
                  }`}
                >
                  <div className="glass rounded-2xl p-6 inline-block w-full sm:w-auto sm:min-w-[280px] hover:border-cyan-glow/50 transition-colors">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider ${typeColors[item.type]}`}
                    >
                      {item.type} · {item.year}
                    </span>
                    <h3 className="font-display text-lg text-ink-50 mt-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-400 mt-0.5">{item.org}</p>
                    <p className="text-sm text-ink-300 mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <span className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 top-1 w-3 h-3 rounded-full bg-ink-950 border-2 border-cyan-glow" />

                <div className="hidden sm:block sm:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
