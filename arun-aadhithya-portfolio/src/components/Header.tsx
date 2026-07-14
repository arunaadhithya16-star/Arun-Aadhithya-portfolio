import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function Header({ activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/75 backdrop-blur-xl border-b border-outline-variant/30 shadow-[0_4px_30px_rgba(107,56,212,0.03)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Logo and Name */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 group cursor-pointer focus:outline-none"
          id="btn-logo-nav"
        >
          <img
            alt="Arun Aadhithya Logo"
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB85jcT6-tFvn12pUOlmoeMwz4huHEojMwFITSa6oX9bpnqUMsei391HYD_Dwr-ZeqIeOQvxpWM-j8VnjQOV0yfi04RCMTrObBXkMfVIhGNKncQWOq-P42y7DwjvTGkyyFTY-93C5-YBA51JT4QglfY82Jp3yiMjTRNQEegNF7zPHd5eNivGM_se0GM30wQwY1Eey6xT2BQwhss6SoXZEbrcs5tFCUyAOxQRXPa56OaPBUkZz0v7zYfS45VrvdTxVsekGuvk2YpDBg"
          />
          <span className="font-sans font-semibold text-lg text-on-surface tracking-tighter transition-colors group-hover:text-primary">
            Arun Aadhithya
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-sans font-medium text-sm transition-all duration-300 hover:text-primary relative py-1 cursor-pointer focus:outline-none ${
                activeSection === item.id
                  ? "text-primary font-semibold"
                  : "text-on-surface-variant"
              }`}
              id={`nav-link-${item.id}`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Header Right Interactions */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleNavClick("contact")}
            className="hidden sm:flex px-6 py-2 bg-primary text-on-primary rounded-full font-sans text-xs font-semibold hover:bg-primary-container hover:text-on-primary-container transition-all duration-300 shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/25 cursor-pointer focus:outline-none"
            id="btn-hire-me"
          >
            Hire Me
          </button>
          <div className="p-[2px] bg-gradient-to-tr from-primary to-tertiary rounded-full animate-pulse">
            <img
              alt="Profile avatar"
              className="w-8 h-8 rounded-full border border-surface object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4VOTa2JTQTbvTIsBiFgQ9UMuA-AJXHphBc0Y8eohjQRWsiPNXLv3Ss5Uqh9vsyWyFEVFkTkXgcHlc_cIvovcmjiIoEoIi4TUfzWILQlUwOUGnck4_7uYqmAZQQUd48O13mExv_Ro10r4DCKCT7dg7deXSKPZ3iTwILUaRWdefBPcMJBGH3D2NRLFnKoAtrKBwcS_YprmfCkbZy-zJwIVlyBuC52IZqnWJ_iR_xLMZW6mAixHkoE7IV2ucYEPfcJwwY-n5u5c15Yc"
            />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-on-surface hover:text-primary transition-colors cursor-pointer focus:outline-none"
            aria-label="Toggle Menu"
            id="btn-mobile-menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-surface border-b border-outline-variant/30 overflow-hidden shadow-xl"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-3 px-4 rounded-xl font-sans text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? "bg-primary-fixed text-on-primary-fixed font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container-low"
                  } cursor-pointer focus:outline-none`}
                  id={`mobile-nav-link-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick("contact")}
                className="w-full mt-2 py-3 bg-primary text-on-primary rounded-xl font-sans text-sm font-semibold hover:bg-primary-container hover:text-on-primary-container transition-all text-center cursor-pointer focus:outline-none"
                id="btn-mobile-hire-me"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
