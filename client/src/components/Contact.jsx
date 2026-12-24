import { useState } from 'react';
import { Send, Mail, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { CONTACT_ENDPOINT, SOCIAL_LINKS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please tell me a little about your project.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (CONTACT_ENDPOINT) {
      await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28 scroll-mt-20 border-t border-cyan-300/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <Reveal className="p-6 sm:p-10 lg:p-12 border border-cyan-400/20 bg-[radial-gradient(ellipse_500px_220px_at_10%_0%,rgba(45,226,230,0.12),transparent_60%),linear-gradient(135deg,rgba(14,36,52,0.7),rgba(10,20,36,0.92))]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal delay={80} className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#2de2e6]">
                <span className="w-5 h-px bg-gradient-to-r from-[#2de2e6] to-[#3ef0a5]" />
                Contact
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] 2xl:text-[3.25rem] leading-[1.12] tracking-[-0.03em] text-white">
                Let's build something <span className="text-[#2de2e6]">real.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Have a project in mind or need a website built? Send a message and let's make it
                happen.
              </p>
              {SOCIAL_LINKS.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7cf6ff] hover:text-white transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </Reveal>

            <Reveal delay={160} className="lg:col-span-7">
              {submitted ? (
                <div className=" p-8 bg-[#0a1424]/80 border border-emerald-400/25 flex flex-col items-start gap-4">
                  <CheckCircle2 className="w-10 h-10 text-[#3ef0a5]" />
                  <h3 className="font-display font-bold text-xl text-white">Message sent</h3>
                  <p className="text-sm text-slate-300">
                    Thanks for reaching out — I'll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="text-xs font-semibold text-[#2de2e6] hover:text-[#7cf6ff]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        aria-invalid={errors.name ? 'true' : 'false'}
                        className="w-full px-4 py-3  bg-[#0a1424]/80 border border-cyan-300/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
                      />
                      {errors.name && (
                        <p className="text-xs text-rose-400 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        aria-invalid={errors.email ? 'true' : 'false'}
                        className="w-full px-4 py-3  bg-[#0a1424]/80 border border-cyan-300/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-400 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                      Project / Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me what you're building..."
                      aria-invalid={errors.message ? 'true' : 'false'}
                      className="w-full px-4 py-3  bg-[#0a1424]/80 border border-cyan-300/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-400 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5  font-semibold text-sm sm:text-base text-[#042a28] bg-gradient-to-r from-[#2de2e6] to-[#53f0d0] hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(45,226,230,0.28)] transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    Send Message
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
