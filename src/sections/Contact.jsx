import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Github, Linkedin, Send, ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import FloatingOrbs from "../components/FloatingOrbs.jsx";
import { staggerReveal } from "../animations/scrollAnimations.js";

// NOTE: GitHub / LinkedIn URLs are placeholders — replace "#" with your
// real profile links (your resume lists them as "Portfolio / LinkedIn /
// GitHub" without the actual URLs, so they couldn't be filled in automatically).
const socials = [
  { label: "Email", value: "ayushawasthi5363@gmail.com", icon: Mail, href: "mailto:ayushawasthi5363@gmail.com" },
  { label: "Phone", value: "+91 7318476201", icon: Phone, href: "tel:+917318476201" },
  { label: "GitHub", value: "Ytlankadhipati", icon: Github, href: "https://github.com/Ytlankadhipati" },
  { label: "LinkedIn", value: "ayush-awasthi-lankadhipati", icon: Linkedin, href: "https://www.linkedin.com/in/ayush-awasthi-lankadhipati/" },
];

function FloatingLabelInput({ label, type = "text", textarea = false, value, onChange }) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  const Tag = textarea ? "textarea" : "input";

  return (
    <div className="relative">
      <Tag
        type={!textarea ? type : undefined}
        rows={textarea ? 4 : undefined}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="peer w-full bg-transparent border-b border-ink-600 focus:border-cyan-glow outline-none pt-6 pb-2 text-ink-50 transition-colors resize-none"
      />
      <label
        className={`absolute left-0 transition-all duration-300 pointer-events-none text-ink-400 ${
          active ? "top-0 text-xs text-cyan-glow" : "top-6 text-sm"
        }`}
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = staggerReveal(".contact-reveal", { scope: sectionRef.current });
    return () => ctx.revert();
  }, []);

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      <FloatingOrbs className="opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great."
          description="Have a project in mind, an opportunity, or just want to talk tech? My inbox is open."
        />

        <div className="grid lg:grid-cols-[0.8fr_1fr] gap-10">
          {/* Socials */}
          <div className="contact-reveal flex flex-col gap-4">
            {socials.map(({ label, value, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                data-cursor="hover"
                className="group glass rounded-2xl p-5 flex items-center gap-4 hover:border-violet-glow/50 transition-colors"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-violet-glow/30 to-cyan-glow/20 flex items-center justify-center">
                  <Icon size={18} className="text-ink-50" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-ink-400 font-mono uppercase tracking-wider">
                    {label}
                  </p>
                  <p className="text-sm text-ink-100 truncate">{value}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-ink-400 group-hover:text-cyan-glow group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                />
              </a>
            ))}

            <div className="glass rounded-2xl p-5 mt-2">
              <p className="text-xs text-ink-400 leading-relaxed">
                Based in Lucknow, Uttar Pradesh, India · Open to internships
                and entry-level full-stack roles.
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="contact-reveal glass-strong rounded-3xl p-8 sm:p-10 flex flex-col gap-8"
          >
            <FloatingLabelInput
              label="Your Name"
              value={form.name}
              onChange={handleChange("name")}
            />
            <FloatingLabelInput
              label="Your Email"
              type="email"
              value={form.email}
              onChange={handleChange("email")}
            />
            <FloatingLabelInput
              label="Message"
              textarea
              value={form.message}
              onChange={handleChange("message")}
            />

            <MagneticButton type="submit" className="self-start">
              {sent ? "Sent!" : "Send Message"}
              <Send size={15} />
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
}
