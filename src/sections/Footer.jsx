import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollTop = () =>
    document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative px-6 py-10 border-t border-ink-700/60">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-xs text-ink-400 font-mono">
          © {new Date().getFullYear()} Ayush Awasthi. Built with React, GSAP
          &amp; Tailwind.
        </p>

        <div className="flex items-center gap-4">
          <a href="mailto:ayushawasthi5363@gmail.com" data-cursor="hover" className="text-ink-400 hover:text-cyan-glow transition-colors">
            <Mail size={16} />
          </a>
          {/* GitHub */}
          <a href="https://github.com/Ytlankadhipati" target="_blank" rel="noreferrer" data-cursor="hover" className="text-ink-400 hover:text-cyan-glow transition-colors">
            <Github size={16} />
          </a>
          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/ayush-awasthi-lankadhipati/" target="_blank" rel="noreferrer" data-cursor="hover" className="text-ink-400 hover:text-cyan-glow transition-colors">
            <Linkedin size={16} />
          </a>
          <button
            onClick={scrollTop}
            data-cursor="hover"
            className="ml-2 w-8 h-8 rounded-full glass flex items-center justify-center hover:border-cyan-glow/60 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
