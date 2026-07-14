import { GraduationCap, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "../data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-surface-container-lowest relative overflow-hidden">
      {/* Subtle Background Accent */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-tertiary/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Editorial Subtitle Section */}
        <div className="flex items-center gap-4 mb-14" id="about-section-header">
          <div className="h-[2px] w-12 bg-primary rounded-full" />
          <h2 className="font-sans font-extrabold text-sm text-primary uppercase tracking-widest">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Landscape Professional Portrait with Dot Matrix background */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center relative group"
            id="about-image-container"
          >
            {/* Decortive Dot Grid Behind Portrait */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[radial-gradient(#6b38d4_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-40 z-0 rounded-xl" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[radial-gradient(#712edd_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-40 z-0 rounded-xl" />

            {/* Structured Glass Frame */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-on-surface/5 border border-outline-variant/30 z-10 bg-surface">
              <img
                alt="Arun Aadhithya Portrait"
                className="w-full max-w-sm md:max-w-md lg:max-w-none h-80 lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-103"
                src={PORTFOLIO_DATA.aboutImage}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Column: Narrative content, Educational Card, Technical interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col gap-8"
            id="about-content"
          >
            <div>
              <h3 className="font-sans font-bold text-3xl text-on-surface mb-4 leading-tight tracking-tight">
                Crafting meaningful digital experiences
              </h3>
              <p className="font-sans text-base text-on-surface-variant leading-relaxed">
                {PORTFOLIO_DATA.aboutText}
              </p>
            </div>

            {/* Education Card */}
            <div
              className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/35 shadow-sm hover:shadow-md hover:border-primary/25 transition-all duration-300 relative overflow-hidden"
              id="education-card"
            >
              {/* Highlight bar */}
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-primary to-tertiary" />
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-sm text-primary uppercase tracking-wider mb-1">
                    Education
                  </h4>
                  <p className="font-sans font-bold text-lg text-on-surface">
                    {PORTFOLIO_DATA.education.institution}
                  </p>
                  <p className="font-sans text-sm text-on-surface-variant mt-1 font-medium">
                    {PORTFOLIO_DATA.education.degree} in {PORTFOLIO_DATA.education.major}
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Interests */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-tertiary" />
                <h4 className="font-sans font-bold text-sm text-on-surface uppercase tracking-wider">
                  Technical Interests
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.technicalInterests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-surface-container-low text-on-surface rounded-xl text-xs font-semibold border border-outline-variant/25 hover:border-primary/30 hover:bg-surface-container-lowest hover:text-primary transition-all duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
