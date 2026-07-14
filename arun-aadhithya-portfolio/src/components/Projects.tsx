import { Github, ExternalLink, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { PROJECTS_DATA } from "../data";

export default function Projects() {
  // Let's decide grid-span classes for asymmetric layout
  const getColSpan = (idx: number) => {
    switch (idx) {
      case 0:
        return "lg:col-span-7";
      case 1:
        return "lg:col-span-5";
      case 2:
        return "lg:col-span-5";
      case 3:
        return "lg:col-span-7";
      default:
        return "lg:col-span-6";
    }
  };

  return (
    <section id="projects" className="py-24 bg-surface-container-lowest relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[40%] right-[-150px] w-96 h-96 bg-tertiary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-14" id="projects-section-header">
          <div className="flex items-center gap-4">
            <div className="h-[2px] w-12 bg-primary rounded-full" />
            <h2 className="font-sans font-extrabold text-sm text-primary uppercase tracking-widest">
              Selected Works
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full border border-outline-variant/30 select-none">
            <Sparkles size={14} className="text-primary animate-pulse" />
            Interactive Portfolio
          </div>
        </div>

        {/* Bento Staggered Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="projects-bento-grid">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`${getColSpan(idx)} relative h-[450px] rounded-3xl overflow-hidden border border-outline-variant/30 shadow-md group hover:shadow-xl hover:border-primary/20 hover:-translate-y-1 transition-all duration-500`}
            >
              {/* Backing Cover Image */}
              <div className="absolute inset-0 z-0">
                <img
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={project.image}
                  referrerPolicy="no-referrer"
                />
                {/* Visual Glassmorphic gradient overlay that ensures textual readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent transition-opacity duration-500" />
              </div>

              {/* Card Contents */}
              <div className="absolute inset-0 z-10 p-6 sm:p-8 flex flex-col justify-end gap-4 text-white">
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-white/90 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-sm text-white/70 leading-relaxed max-w-xl">
                  {project.description}
                </p>

                {/* Actions */}
                <div className="flex gap-3 mt-2">
                  <a
                    href={project.github}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-sans text-xs font-semibold text-white transition-all flex items-center gap-1.5 backdrop-blur-md cursor-pointer"
                    id={`btn-github-${project.id}`}
                  >
                    <Github size={14} /> Github
                  </a>
                  <a
                    href={project.live}
                    className="px-4 py-2 bg-primary hover:bg-primary-container hover:text-on-primary-container rounded-xl font-sans text-xs font-semibold text-white transition-all flex items-center gap-1.5 cursor-pointer"
                    id={`btn-live-${project.id}`}
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
