import { useState } from "react";
import { Award, Trophy, Cloud, FileText, Download, Eye, ExternalLink, Sparkles, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CERTIFICATIONS_DATA } from "../data";

export default function Certifications() {
  const [downloading, setDownloading] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Award":
        return <Award size={22} className="text-primary" />;
      case "Trophy":
        return <Trophy size={22} className="text-tertiary" />;
      case "Cloud":
        return <Cloud size={22} className="text-secondary" />;
      default:
        // fallback for BrainCircuit or others
        return <Sparkles size={22} className="text-primary-container" />;
    }
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      // Simulate download notification trigger
    }, 2000);
  };

  return (
    <section id="certifications" className="py-24 bg-surface-container-lowest relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-[50%] right-[10%] w-72 h-72 bg-tertiary/5 rounded-full filter blur-[90px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Editorial Header */}
        <div className="flex items-center gap-4 mb-14" id="certifications-section-header">
          <div className="h-[2px] w-12 bg-primary rounded-full" />
          <h2 className="font-sans font-extrabold text-sm text-primary uppercase tracking-widest">
            Certifications & Accomplishments
          </h2>
        </div>

        {/* 4-Column Grid of Achievements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24" id="certifications-grid">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 bg-surface-container-low border border-outline-variant/30 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 group relative"
            >
              {/* Icon Accent */}
              <div className="w-12 h-12 rounded-xl bg-surface-container-lowest flex items-center justify-center border border-outline-variant/15 shadow-inner transition-transform duration-300 group-hover:scale-105">
                {getIcon(cert.icon)}
              </div>

              {/* Text */}
              <div>
                <h3 className="font-sans font-bold text-base text-on-surface leading-snug">
                  {cert.title}
                </h3>
                <p className="font-sans text-xs text-primary font-bold uppercase tracking-wider mt-1">
                  {cert.issuer}
                </p>
                {cert.score && (
                  <span className="inline-block mt-2 px-2 py-0.5 bg-primary-fixed text-on-primary-fixed rounded-md text-[10px] font-bold">
                    {cert.score}
                  </span>
                )}
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-3">
                  {cert.description}
                </p>
              </div>

              {/* Verify Link */}
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  className="mt-auto pt-2 inline-flex items-center gap-1 font-sans text-xs font-semibold text-primary hover:underline"
                  id={`btn-verify-${cert.id}`}
                >
                  Verify <ExternalLink size={12} />
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Interactive Resume Showcase Container */}
        <div id="resume">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="p-8 sm:p-10 bg-gradient-to-tr from-surface-container-low to-surface-container-high border border-outline-variant/40 rounded-3xl shadow-lg relative overflow-hidden flex flex-col lg:flex-row items-center gap-10"
          >
            {/* Ambient inner circle glow */}
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-primary/10 rounded-full filter blur-[60px] pointer-events-none" />

            {/* Left Side: Schematic illustration of CV document */}
            <div
              className="w-full max-w-[260px] aspect-[1/1.4] bg-surface-container-lowest rounded-2xl shadow-xl shadow-primary/5 border border-outline-variant/20 p-5 flex flex-col gap-4 select-none shrink-0 relative group"
              id="resume-mock-cv"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

              {/* CV Header details */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-sans font-extrabold text-sm border border-primary/15">
                  AA
                </div>
                <div className="flex-1">
                  <div className="h-3.5 bg-on-surface/80 rounded-full w-24 mb-1.5" />
                  <div className="h-2 bg-on-surface-variant/40 rounded-full w-16" />
                </div>
              </div>

              <div className="h-[1px] bg-outline-variant/30 my-1" />

              {/* CV Skeleton lines */}
              <div className="flex flex-col gap-2">
                <div className="h-2.5 bg-primary/15 rounded-full w-12" />
                <div className="h-2 bg-on-surface-variant/25 rounded-full w-full" />
                <div className="h-2 bg-on-surface-variant/25 rounded-full w-11/12" />
              </div>

              <div className="flex flex-col gap-2">
                <div className="h-2.5 bg-primary/15 rounded-full w-16" />
                <div className="h-2 bg-on-surface-variant/25 rounded-full w-full" />
                <div className="h-2 bg-on-surface-variant/25 rounded-full w-10/12" />
              </div>

              <div className="flex flex-col gap-2 mt-auto">
                <div className="h-2 bg-primary/20 rounded-full w-20 self-center" />
              </div>
            </div>

            {/* Right Side: Resume actions and explanations */}
            <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start gap-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-lowest rounded-full text-[10px] font-bold text-primary uppercase tracking-wider border border-outline-variant/25">
                <FileText size={12} /> Curriculum Vitae
              </span>
              <h3 className="font-sans font-extrabold text-3xl text-on-surface leading-tight tracking-tight">
                Looking for my complete credentials?
              </h3>
              <p className="font-sans text-base text-on-surface-variant max-w-xl leading-relaxed">
                Download my comprehensive curriculum vitae to view detailed academic milestones, complete coursework summaries, tech stacks, and detailed project outlines in high-resolution PDF format.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mt-2">
                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="px-6 py-3 bg-primary text-on-primary font-sans text-xs font-semibold rounded-xl hover:bg-primary-container hover:text-on-primary-container shadow-md hover:shadow-lg hover:shadow-primary/25 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-85 focus:outline-none"
                  id="resume-download-btn"
                >
                  {downloading ? (
                    <>
                      <Check size={15} className="animate-bounce" /> Downloading...
                    </>
                  ) : (
                    <>
                      <Download size={15} /> Download Resume PDF
                    </>
                  )}
                </button>
                <a
                  href="#contact"
                  className="px-6 py-3 bg-surface-container-lowest text-on-surface border border-outline-variant/35 font-sans text-xs font-semibold rounded-xl hover:border-primary/45 hover:shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="resume-view-btn"
                >
                  <Eye size={15} /> Contact for Full CV
                </a>
              </div>

              {/* Success Alert Banner (Smooth Transition Animation) */}
              <AnimatePresence>
                {downloading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-2 bg-primary/10 border border-primary/20 rounded-xl py-2 px-4 flex items-center gap-2 text-primary text-xs font-semibold"
                    id="download-toast"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Your download will begin shortly!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
