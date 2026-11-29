import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import MagneticButton from "../components/MagneticButton.jsx";
import FloatingOrbs from "../components/FloatingOrbs.jsx";
import { gsap } from "gsap";

export default function Hero() {
  const sectionRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 55, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 55, damping: 20 });

  // Background giant typography drifts opposite to the cursor (deepest layer).
  const bgTextX = useTransform(springX, [-0.5, 0.5], [22, -22]);
  const bgTextY = useTransform(springY, [-0.5, 0.5], [14, -14]);
  // Avatar/photo card drifts with the cursor (front layer) — the offset
  // between the two is what sells the depth, same idea as the reference.
  const avatarX = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const avatarY = useTransform(springY, [-0.5, 0.5], [-10, 10]);
  const badgeX = useTransform(springX, [-0.5, 0.5], [-28, 28]);
  const badgeY = useTransform(springY, [-0.5, 0.5], [-18, 18]);

  useEffect(() => {
    const handleMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX / innerWidth - 0.5);
      mouseY.set(e.clientY / innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(
        ".hero-bgword",
        { opacity: 0, scale: 1.08 },
        { opacity: 1, scale: 1, duration: 1.4, ease: "power4.out" }
      )
        .fromTo(
          ".hero-label",
          { y: -16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          "-=1"
        )
        .fromTo(
          ".hero-avatar",
          { opacity: 0, scale: 0.85, rotate: 6 },
          { opacity: 1, scale: 1, rotate: 0, duration: 1, ease: "power4.out" },
          "-=1"
        )
        .fromTo(
          ".hero-word",
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, ease: "power4.out", stagger: 0.08 },
          "-=0.7"
        )
        .fromTo(
          ".hero-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ".hero-cta",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.1 },
          "-=0.5"
        )
        .fromTo(
          ".hero-badge",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12 },
          "-=0.6"
        );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-32 pb-20 bg-grid-faint bg-grid"
    >
      <div className="absolute inset-0 bg-radial-fade" />
      <FloatingOrbs />

      {/* Giant layered background typography — the "DESIGN" of the reference */}
      <motion.div
        style={{ x: bgTextX, y: bgTextY }}
        aria-hidden="true"
        className="hero-bgword opacity-0 pointer-events-none absolute inset-x-0 top-[8%] sm:top-[10%] select-none z-0"
      >
        <span className="block font-display font-bold uppercase leading-none text-[22vw] sm:text-[16vw] lg:text-[12rem] text-ink-50/[0.05] whitespace-nowrap tracking-tight">
          Full Stack
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl w-full px-6">
        {/* Top label row, like the small name tag in the reference */}
        <motion.div
          style={{ x: badgeX, y: badgeY }}
          className="hero-label opacity-0 flex items-center justify-between mb-10 sm:mb-16"
        >
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-ink-300">
            Ayush Awasthi
          </span>
          <span className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-ink-400">
            <Sparkles size={14} className="text-cyan-glow" />
            Lucknow, India
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          {/* Left: name + tagline + CTA, sitting over the giant background word */}
          <div className="relative">
            <h1 className="font-display font-semibold text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[4.2rem] tracking-tight text-ink-50">
              <span className="block overflow-hidden">
                <span className="hero-word inline-block">Ayush</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-word inline-block text-gradient">Awasthi</span>
              </span>
            </h1>

            <p className="hero-sub opacity-0 mt-6 max-w-md text-ink-300 text-base sm:text-lg leading-relaxed">
              Computer Science Engineering student &amp; full-stack
              developer. I build scalable, secure web apps with Python,
              Flask, JavaScript, React, and the MERN stack.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <span className="hero-cta opacity-0">
                <MagneticButton
                  as="a"
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View Projects
                  <ArrowUpRight size={16} />
                </MagneticButton>
              </span>
              <span className="hero-cta opacity-0">
                <MagneticButton
                  as="a"
                  href="#contact"
                  variant="ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Contact Me
                </MagneticButton>
              </span>
            </div>

            <div className="hero-sub opacity-0 mt-14 hidden sm:flex items-center gap-3 font-mono text-xs text-ink-400">
              <span className="w-8 h-px bg-ink-500" />
              Python · Flask · React · Node.js · Express.js · MongoDB
            </div>
          </div>

          {/* Right: avatar/photo panel overlapping the giant background word */}
          <div className="relative h-[360px] sm:h-[420px] hidden md:flex items-center justify-center">
            <motion.div
              style={{ x: avatarX, y: avatarY }}
              className="hero-avatar opacity-0 relative w-64 sm:w-72 aspect-[3/4] rounded-[2.5rem] glass-strong shadow-card overflow-hidden z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-glow/40 via-fuchsia-500/20 to-cyan-glow/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-8xl font-bold text-ink-50/90">
                  AA
                </span>
              </div>
              <div className="absolute bottom-5 inset-x-5 glass rounded-2xl px-4 py-3 flex items-center justify-between">
                <span className="font-mono text-[11px] text-ink-200">
                  Available for work
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </motion.div>

            {/* Small floating status card overlapping the avatar, echoing
                the layered-card composition from the reference. */}
            <motion.div
              style={{ x: badgeX, y: badgeY }}
              className="hero-badge opacity-0 absolute -bottom-4 -left-6 z-20 w-48 rounded-2xl glass-strong shadow-card p-4"
            >
              <p className="font-mono text-[10px] text-ink-400 mb-1">role.json</p>
              <p className="font-mono text-xs text-ink-100">
                <span className="text-violet-glow">"role"</span>: "Full-Stack Developer"
              </p>
            </motion.div>

            <motion.div
              style={{ x: bgTextX, y: bgTextY }}
              className="hero-badge opacity-0 absolute -top-6 -right-4 z-20 w-40 rounded-2xl glass shadow-card p-4"
            >
              <p className="font-mono text-[10px] text-ink-400 mb-1">stack</p>
              <p className="font-mono text-xs text-cyan-glow">MERN + Flask</p>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.a
        href="#about"
        data-cursor="hover"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-400 z-10"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
