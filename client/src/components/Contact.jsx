import { useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { PROJECT_TYPES, BUDGET_RANGES } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    businessName: '',
    projectType: PROJECT_TYPES[0],
    budget: BUDGET_RANGES[1],
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [submittedData, setSubmittedData] = useState(null);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please provide your full name.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email format (e.g. name@domain.com).';
    }

    if (!formData.projectType) {
      newErrors.projectType = 'Please select a project type.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please describe your project or enquiry.';
    } else if (formData.message.trim().length < 15) {
      newErrors.message = 'Please provide a little more detail (at least 15 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setFormStatus('validated');
      setSubmittedData({ ...formData });
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      businessName: '',
      projectType: PROJECT_TYPES[0],
      budget: BUDGET_RANGES[1],
      message: '',
    });
    setErrors({});
    setFormStatus(null);
    setSubmittedData(null);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative scroll-mt-20 border-t border-white/[0.06]">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] bg-gradient-to-tr from-indigo-600/15 via-purple-600/10 to-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase tracking-wider text-cyan-400 font-medium">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Project Enquiry</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-white">
                Let's discuss your next website or web application.
              </h2>
              <p className="font-body text-base sm:text-lg text-slate-300 leading-relaxed">
                Whether you need a new school portal, an artisan food ordering system, a construction corporate showcase, or an interactive real estate platform, I am ready to help plan and build it.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-4">
              <h3 className="font-display font-semibold text-base text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>What Happens Next?</span>
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300 font-body">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono text-[11px] shrink-0 mt-0.5">
                    1
                  </span>
                  <span>Review of project requirements, timeline, and design scope.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono text-[11px] shrink-0 mt-0.5">
                    2
                  </span>
                  <span>Recommendation on architecture, component layout, and frontend stack.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono text-[11px] shrink-0 mt-0.5">
                    3
                  </span>
                  <span>Clear proposal and milestone schedule before commencing code.</span>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/[0.06] text-xs font-mono text-slate-400 space-y-1">
              <div className="text-slate-300 font-semibold">Backend Integration Ready</div>
              <div>
                This form UI is wired with client validation, ready to connect to your API endpoint.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glow-card rounded-3xl p-6 sm:p-10 bg-[#0d111a]/95 border border-white/10 shadow-2xl">
              {formStatus === 'validated' ? (
                <div className="py-6 space-y-6 text-center animate-fadeIn">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-2xl text-white">
                      Enquiry Form Validated
                    </h3>
                    <p className="font-body text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Frontend data validation completed successfully. The payload below is structured and ready for direct dispatch to your backend API route.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/50 border border-white/10 text-left text-xs font-mono text-slate-300 max-w-lg mx-auto space-y-1 overflow-x-auto">
                    <div className="text-indigo-400 font-semibold pb-1">// Validated Payload Object</div>
                    <div><span className="text-slate-500">fullName:</span> "{submittedData?.fullName}"</div>
                    <div><span className="text-slate-500">email:</span> "{submittedData?.email}"</div>
                    <div><span className="text-slate-500">businessName:</span> "{submittedData?.businessName || 'N/A'}"</div>
                    <div><span className="text-slate-500">projectType:</span> "{submittedData?.projectType}"</div>
                    <div><span className="text-slate-500">budget:</span> "{submittedData?.budget}"</div>
                    <div><span className="text-slate-500">message:</span> "{submittedData?.message}"</div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 rounded-xl font-medium text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30"
                    >
                      Fill Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">
                        Full Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Alex Morgan"
                        aria-required="true"
                        aria-invalid={errors.fullName ? 'true' : 'false'}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                          errors.fullName
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-white/10 focus:border-indigo-500'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="text-xs text-rose-400 flex items-center gap-1 font-body">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">
                        Email Address <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        aria-required="true"
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-white/10 focus:border-indigo-500'
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-xs text-rose-400 flex items-center gap-1 font-body">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="businessName" className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">
                        Business / Project Name <span className="text-slate-500 text-[10px] lowercase">(optional)</span>
                      </label>
                      <input
                        type="text"
                        id="businessName"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder="e.g. Apex Holdings Ltd"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="budget" className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">
                        Estimated Budget <span className="text-slate-500 text-[10px] lowercase">(optional)</span>
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#121622] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b} className="bg-[#121622] text-white">
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">
                      Project Type <span className="text-rose-400">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {PROJECT_TYPES.map((pt) => {
                        const isSelected = formData.projectType === pt;
                        return (
                          <button
                            key={pt}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, projectType: pt }));
                              if (errors.projectType) {
                                setErrors((prev) => ({ ...prev, projectType: null }));
                              }
                            }}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-medium text-left border transition-all duration-200 flex items-center justify-between ${
                              isSelected
                                ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-sm'
                                : 'bg-white/[0.03] border-white/[0.08] text-slate-300 hover:bg-white/[0.06] hover:text-white'
                            }`}
                          >
                            <span>{pt}</span>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                    {errors.projectType && (
                      <p className="text-xs text-rose-400 flex items-center gap-1 font-body">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.projectType}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">
                      Project Description &amp; Goals <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about what you are building, key features required, and any desired launch timelines..."
                      aria-required="true"
                      aria-invalid={errors.message ? 'true' : 'false'}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors resize-y ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-white/10 focus:border-indigo-500'
                      }`}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-xs text-rose-400 flex items-center gap-1 font-body">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl font-medium text-sm sm:text-base text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Validating Form Data...</span>
                        </div>
                      ) : (
                        <>
                          <span>Submit Project Enquiry</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] font-mono text-center text-slate-500 mt-3">
                      All fields marked with an asterisk (*) are required.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
