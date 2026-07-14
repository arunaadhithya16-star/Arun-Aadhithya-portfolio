import { Download, ArrowRight, Terminal, Braces, Layers, Award } from "lucide-react";
import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "../data";

export default function Hero() {
  const handleScrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToResume = () => {
    const element = document.getElementById("resume");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-surface"
    >
      {/* Dynamic Background Blur Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[10%] w-[350px] h-[350px] bg-primary/10 rounded-full filter blur-[100px] opacity-75 animate-pulse" />
        <div className="absolute top-[35%] right-[5%] w-[450px] h-[450px] bg-tertiary-container/10 rounded-full filter blur-[120px] opacity-70" />
        <div className="absolute bottom-[5%] left-[25%] w-[300px] h-[300px] bg-primary-fixed/20 rounded-full filter blur-[90px] opacity-60 animate-pulse" />
      </div>

      <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Header text and taglines */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start gap-6"
        >
          {/* Availability Indicator */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-surface-container-low rounded-full shadow-sm border border-outline-variant/35 text-primary font-sans text-xs font-semibold tracking-wider">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          {/* Title Header */}
          <h1 className="font-sans font-extrabold text-5xl md:text-6xl text-on-surface leading-none tracking-tight">
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-tertiary to-primary-container">
              Arun Aadhithya
            </span>
          </h1>

          {/* Specialization Tag Chips */}
          <div className="flex flex-wrap gap-2.5">
            <span className="px-4 py-1.5 bg-surface-container-high rounded-full text-on-surface-variant font-sans text-xs font-semibold shadow-sm border border-outline-variant/20 hover:border-primary/30 transition-colors">
              CS Engineering Student
            </span>
            <span className="px-4 py-1.5 bg-surface-container-high rounded-full text-on-surface-variant font-sans text-xs font-semibold shadow-sm border border-outline-variant/20 hover:border-primary/30 transition-colors">
              AI & ML Enthusiast
            </span>
            <span className="px-4 py-1.5 bg-surface-container-high rounded-full text-on-surface-variant font-sans text-xs font-semibold shadow-sm border border-outline-variant/20 hover:border-primary/30 transition-colors">
              Full-Stack Developer
            </span>
          </div>

          {/* Bio paragraph */}
          <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            {PORTFOLIO_DATA.bio}
          </p>

          {/* CTA actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full sm:w-auto">
            <button
              onClick={handleScrollToResume}
              className="group relative px-6 py-3.5 bg-gradient-to-br from-primary to-tertiary text-on-primary font-sans text-sm font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/35 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer focus:outline-none"
              id="hero-btn-resume"
            >
              Download Resume{" "}
              <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={handleScrollToProjects}
              className="px-6 py-3.5 bg-surface-container-lowest text-on-surface font-sans text-sm font-semibold rounded-xl shadow-sm border border-outline-variant/30 hover:border-primary/40 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-md cursor-pointer focus:outline-none"
              id="hero-btn-projects"
            >
              View Projects{" "}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Tech Stack Indicator Section */}
          <div className="mt-8 flex flex-wrap items-center gap-4 text-on-surface-variant font-sans text-xs font-bold uppercase tracking-widest">
            <span>Tech Stack</span>
            <div className="h-[1px] w-12 bg-outline-variant/40" />
            <div className="flex gap-4 text-on-surface">
              <div
                className="flex items-center gap-1 bg-surface-container-low px-2.5 py-1.5 rounded-lg border border-outline-variant/20"
                title="Engineering / Coding"
              >
                <Terminal size={14} className="text-primary" />
              </div>
              <div
                className="flex items-center gap-1 bg-surface-container-low px-2.5 py-1.5 rounded-lg border border-outline-variant/20"
                title="Algorithms"
              >
                <Braces size={14} className="text-tertiary" />
              </div>
              <div
                className="flex items-center gap-1 bg-surface-container-low px-2.5 py-1.5 rounded-lg border border-outline-variant/20"
                title="Full-Stack Infrastructure"
              >
                <Layers size={14} className="text-secondary" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Large portrait image and badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end relative"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] select-none">
            {/* Spinning decorative orbit border rings */}
            <div className="absolute inset-[-10px] rounded-full border border-dashed border-primary/25 animate-[spin_35s_linear_infinite]" />
            <div className="absolute inset-[-20px] rounded-full border border-primary/10 animate-[spin_45s_linear_infinite_reverse]" />

            {/* Circular Profile Wrapper */}
            <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl shadow-primary/15 border-[5px] border-surface-container-lowest/80 backdrop-blur-sm z-10 group">
              <img
                alt="Arun Aadhithya Portrait"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={PORTFOLIO_DATA.avatar}
                referrerPolicy="no-referrer"
              />
              {/* Glassmorphic Overlay Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none" />
            </div>

            {/* Floating Dean's List Badge */}
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-2 -left-2 sm:bottom-6 sm:-left-6 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-3.5 rounded-2xl shadow-xl shadow-primary/10 z-30 flex items-center gap-3 border border-outline-variant/30 select-none hover:scale-105 transition-transform"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-inner">
                <Award size={20} className="fill-primary/10" />
              </div>
              <div className="text-left">
                <p className="font-sans font-bold text-sm text-on-surface m-0 leading-none">
                  Dean's List
                </p>
                <p className="font-sans text-xs text-on-surface-variant m-0 mt-1 font-medium">
                  2023 - 2024
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
