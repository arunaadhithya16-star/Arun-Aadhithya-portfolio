import { useState, FormEvent, ChangeEvent } from "react";
import { Mail, MapPin, Send, Github, Linkedin, Twitter, CheckCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Basic Validation checks
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFormStatus("error");
      setErrorMessage("Please fill out all the input fields before submitting.");
      return;
    }

    if (!formData.email.includes("@")) {
      setFormStatus("error");
      setErrorMessage("Please supply a valid email address.");
      return;
    }

    setFormStatus("sending");

    // Simulate sending form submission
    setTimeout(() => {
      setFormStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-surface relative overflow-hidden">
      {/* Background glow blur */}
      <div className="absolute bottom-[-100px] left-[-50px] w-80 h-80 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Editorial Header */}
        <div className="flex items-center gap-4 mb-14" id="contact-section-header">
          <div className="h-[2px] w-12 bg-primary rounded-full" />
          <h2 className="font-sans font-extrabold text-sm text-primary uppercase tracking-widest">
            Get In Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Descriptions and Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-8" id="contact-info-panel">
            <div>
              <h3 className="font-sans font-bold text-3xl text-on-surface mb-4 leading-tight tracking-tight">
                Let's discuss your next breakthrough project
              </h3>
              <p className="font-sans text-base text-on-surface-variant leading-relaxed">
                Whether you're looking to recruit an engineering intern, collaborate on an open-source tool, or consult on a machine learning model, feel free to send a message!
              </p>
            </div>

            {/* Direct Channels */}
            <div className="flex flex-col gap-4">
              {/* Email channel */}
              <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline-variant/25">
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="font-sans text-[10px] text-on-surface-variant font-bold uppercase tracking-wider leading-none">
                    Email Address
                  </p>
                  <a
                    href="mailto:arun.aadhithya@example.com"
                    className="font-sans font-bold text-sm text-on-surface hover:text-primary transition-colors mt-1 block"
                    id="link-contact-email"
                  >
                    arun.aadhithya@example.com
                  </a>
                </div>
              </div>

              {/* Location channel */}
              <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline-variant/25">
                <div className="w-11 h-11 bg-tertiary/10 rounded-xl flex items-center justify-center text-tertiary shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-sans text-[10px] text-on-surface-variant font-bold uppercase tracking-wider leading-none">
                    Current Location
                  </p>
                  <p className="font-sans font-bold text-sm text-on-surface mt-1">
                    Madurai, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social handles links */}
            <div>
              <p className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">
                Social Networks
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-11 h-11 bg-surface-container-low hover:bg-primary/10 hover:text-primary border border-outline-variant/25 rounded-full flex items-center justify-center text-on-surface-variant transition-all hover:scale-110"
                  title="LinkedIn"
                  id="contact-social-linkedin"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="#"
                  className="w-11 h-11 bg-surface-container-low hover:bg-primary/10 hover:text-primary border border-outline-variant/25 rounded-full flex items-center justify-center text-on-surface-variant transition-all hover:scale-110"
                  title="GitHub"
                  id="contact-social-github"
                >
                  <Github size={18} />
                </a>
                <a
                  href="#"
                  className="w-11 h-11 bg-surface-container-low hover:bg-primary/10 hover:text-primary border border-outline-variant/25 rounded-full flex items-center justify-center text-on-surface-variant transition-all hover:scale-110"
                  title="Twitter"
                  id="contact-social-twitter"
                >
                  <Twitter size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: interactive, fully validated form */}
          <div className="lg:col-span-7" id="contact-form-panel">
            <div className="p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant/35 rounded-3xl shadow-sm relative overflow-hidden">
              <h3 className="font-sans font-bold text-xl text-on-surface mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="font-sans text-xs font-semibold text-on-surface-variant">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      disabled={formStatus === "sending" || formStatus === "success"}
                      className="w-full px-4 py-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-on-surface font-sans text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/15 transition-all disabled:opacity-60"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="font-sans text-xs font-semibold text-on-surface-variant">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      disabled={formStatus === "sending" || formStatus === "success"}
                      className="w-full px-4 py-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-on-surface font-sans text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/15 transition-all disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="font-sans text-xs font-semibold text-on-surface-variant">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry about software internship"
                    disabled={formStatus === "sending" || formStatus === "success"}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-on-surface font-sans text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/15 transition-all disabled:opacity-60"
                  />
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="font-sans text-xs font-semibold text-on-surface-variant">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, or requirement..."
                    rows={4}
                    disabled={formStatus === "sending" || formStatus === "success"}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-on-surface font-sans text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/15 transition-all resize-none disabled:opacity-60"
                  />
                </div>

                {/* Form feedback message */}
                <AnimatePresence mode="wait">
                  {formStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 bg-error-container text-on-error-container rounded-xl flex items-center gap-3 border border-error/25 text-xs font-semibold"
                    >
                      <AlertCircle size={16} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {formStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-5 bg-primary/10 text-primary rounded-xl flex flex-col gap-1 border border-primary/20 text-xs font-semibold"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle size={16} className="shrink-0 text-primary" />
                        <span>Message Sent Successfully!</span>
                      </div>
                      <p className="font-normal text-on-surface-variant mt-1">
                        Thank you for reaching out, Arun will respond to your email as soon as possible.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={formStatus === "sending" || formStatus === "success"}
                  className="px-6 py-3.5 bg-primary hover:bg-primary-container hover:text-on-primary-container text-on-primary rounded-xl font-sans text-xs font-semibold shadow-md shadow-primary/15 hover:shadow-lg hover:shadow-primary/25 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none mt-2"
                  id="contact-form-submit-btn"
                >
                  {formStatus === "sending" ? (
                    "Sending Message..."
                  ) : (
                    <>
                      Send Message <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
