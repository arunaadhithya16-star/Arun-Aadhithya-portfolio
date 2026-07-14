import { Briefcase, CodeXml, GraduationCap, Calendar, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { EXPERIENCE_DATA } from "../data";

export default function Experience() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Briefcase":
        return <Briefcase size={18} />;
      case "CodeXml":
        return <CodeXml size={18} />;
      case "GraduationCap":
        return <GraduationCap size={18} />;
      default:
        return <Briefcase size={18} />;
    }
  };

  return (
    <section id="experience" className="py-24 bg-surface relative overflow-hidden">
      {/* Background Ornamentation */}
      <div className="absolute top-[30%] left-[-80px] w-80 h-80 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-[1000px] mx-auto px-6">
        {/* Editorial Title Header */}
        <div className="flex items-center gap-4 mb-16" id="experience-section-header">
          <div className="h-[2px] w-12 bg-primary rounded-full" />
          <h2 className="font-sans font-extrabold text-sm text-primary uppercase tracking-widest">
            Professional Journey
          </h2>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative border-l-2 border-outline-variant/40 ml-4 md:ml-32 py-4 flex flex-col gap-12" id="experience-timeline">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline Glowing Node */}
              <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-surface border-2 border-primary/50 flex items-center justify-center text-primary shadow-lg shadow-primary/10 group-hover:border-primary group-hover:scale-110 transition-all duration-300 z-10">
                {getIcon(exp.icon)}
              </div>

              {/* Date Indicator (Sticky/Float left on Desktop) */}
              <div className="hidden md:block absolute right-[100%] mr-12 top-2 text-right w-44">
                <p className="font-sans font-bold text-sm text-primary">{exp.period}</p>
                <p className="font-sans text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mt-0.5">
                  Timeline
                </p>
              </div>

              {/* Timeline Content Card */}
              <div
                className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300"
                id={`exp-card-${exp.id}`}
              >
                {/* Mobile Date Badge */}
                <div className="flex md:hidden items-center gap-1.5 mb-3 text-xs font-bold text-primary">
                  <Calendar size={12} />
                  <span>{exp.period}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
                  <div>
                    <h3 className="font-sans font-extrabold text-lg text-on-surface">
                      {exp.role}
                    </h3>
                    <p className="font-sans text-sm text-on-surface-variant font-medium mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 bg-surface-container-lowest px-3 py-1.5 rounded-xl border border-outline-variant/25 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider select-none">
                    <Sparkles size={12} className="text-primary" /> Intern
                  </span>
                </div>

                <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-5">
                  {exp.description}
                </p>

                {/* Tags used in experience */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 bg-surface-container-lowest text-on-surface rounded-lg font-sans text-[11px] font-semibold border border-outline-variant/20 hover:border-primary/20 transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
