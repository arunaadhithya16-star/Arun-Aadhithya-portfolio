import { useState, useEffect, useRef } from "react";
import { Terminal, Laptop, Server, Database, Brain, Wrench } from "lucide-react";
import { motion, useInView } from "motion/react";
import { SKILLS_CATEGORIES, DEVELOPMENT_TOOLS } from "../data";

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function CountUp({ value, suffix = "", duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Skills() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Terminal":
        return <Terminal size={22} />;
      case "Laptop":
        return <Laptop size={22} />;
      case "Server":
        return <Server size={22} />;
      case "Database":
        return <Database size={22} />;
      case "Brain":
        return <Brain size={22} />;
      default:
        return <Wrench size={22} />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-surface relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-[20%] left-[-100px] w-72 h-72 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Editorial Title Header */}
        <div className="flex items-center gap-4 mb-14" id="skills-section-header">
          <div className="h-[2px] w-12 bg-primary rounded-full" />
          <h2 className="font-sans font-extrabold text-sm text-primary uppercase tracking-widest">
            Technical Arsenal
          </h2>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" id="skills-grid">
          {SKILLS_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 group"
            >
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl bg-surface-container-low transition-all duration-300 group-hover:scale-105 ${category.colorClass}`}>
                  {getIcon(category.icon)}
                </div>
                <h3 className="font-sans font-bold text-lg text-on-surface">
                  {category.title}
                </h3>
              </div>

              {/* Skills Sub-tags List */}
              <div className="flex flex-wrap gap-2 mt-2">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 bg-surface-container-low text-on-surface-variant rounded-xl font-sans text-xs font-semibold border border-outline-variant/15 group-hover:border-primary/20 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Development Tools: Wide Horizontal Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="p-6 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 mb-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
          id="dev-tools-card"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-surface-container-low text-secondary hover:bg-secondary/10 transition-colors">
              <Wrench size={22} />
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg text-on-surface">
                Development Tools
              </h3>
              <p className="font-sans text-xs text-on-surface-variant font-medium">
                Environments, version controls, and software utilities I use daily.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {DEVELOPMENT_TOOLS.map((tool, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 bg-surface-container-low text-on-surface rounded-xl font-sans text-xs font-bold border border-outline-variant/15 group-hover:border-secondary/20 transition-all duration-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Counters Statistics Section */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-10 px-6 bg-surface-container-low/60 border border-outline-variant/25 rounded-3xl backdrop-blur-sm select-none"
          id="skills-stats-counters"
        >
          {/* Projects */}
          <div className="text-center flex flex-col gap-1.5">
            <span className="font-sans font-extrabold text-4xl lg:text-5xl text-primary tracking-tight">
              <CountUp value={4} suffix="+" />
            </span>
            <span className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              Projects
            </span>
          </div>

          {/* Technologies */}
          <div className="text-center flex flex-col gap-1.5">
            <span className="font-sans font-extrabold text-4xl lg:text-5xl text-tertiary tracking-tight">
              <CountUp value={9} suffix="+" />
            </span>
            <span className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              Technologies
            </span>
          </div>

          {/* Certifications */}
          <div className="text-center flex flex-col gap-1.5">
            <span className="font-sans font-extrabold text-4xl lg:text-5xl text-secondary tracking-tight">
              <CountUp value={2} suffix="+" />
            </span>
            <span className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              Certifications
            </span>
          </div>

          {/* Passion */}
          <div className="text-center flex flex-col gap-1.5">
            <span className="font-sans font-extrabold text-4xl lg:text-5xl text-primary-container tracking-tight">
              <CountUp value={98} suffix="%" />
            </span>
            <span className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              Passion
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
