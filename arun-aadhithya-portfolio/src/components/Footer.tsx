import { Code, User, Camera, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-surface-container-low py-10 border-t border-outline-variant/30 text-center">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center gap-6">
        {/* Simple Link Icons */}
        <div className="flex gap-8 justify-center">
          <a
            className="text-on-secondary-container hover:text-primary transition-all hover:scale-110 p-2"
            href="#projects"
            title="Projects"
            id="footer-link-projects"
          >
            <Code size={20} />
          </a>
          <a
            className="text-on-secondary-container hover:text-primary transition-all hover:scale-110 p-2"
            href="#about"
            title="About Me"
            id="footer-link-about"
          >
            <User size={20} />
          </a>
          <a
            className="text-on-secondary-container hover:text-primary transition-all hover:scale-110 p-2"
            href="#certifications"
            title="Certifications"
            id="footer-link-certifications"
          >
            <Camera size={20} />
          </a>
        </div>

        {/* Brand & Developer credit */}
        <p className="font-sans text-sm text-on-surface-variant">
          Designed & Developed by{" "}
          <span className="font-semibold text-on-surface">Arun Aadhithya</span>
        </p>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-primary hover:underline transition-all hover:translate-y-[-2px] cursor-pointer focus:outline-none"
          id="btn-back-to-top"
        >
          <ArrowUp size={14} /> Back to Top
        </button>
      </div>
    </footer>
  );
}
