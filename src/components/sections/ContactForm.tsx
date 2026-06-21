import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { COMPANY } from "@/lib/data";
import { ScrollReveal } from "@/components/ScrollReveal";

const SERVICE_OPTIONS = [
  { value: "", label: "Select a service..." },
  { value: "managed-it", label: "Managed IT (MSP)" },
  { value: "cabling", label: "Structured Cabling" },
  { value: "cctv", label: "CCTV & Low Voltage" },
  { value: "telecom", label: "Telecom Systems" },
  { value: "multi", label: "Multiple Services" },
  { value: "assessment", label: "Free Site Assessment" },
];

const CONTACT_DETAILS = [
  { icon: Phone, label: "Phone", value: COMPANY.phone, href: COMPANY.phoneHref },
  { icon: Mail, label: "Email", value: COMPANY.email, href: COMPANY.emailHref },
  { icon: MapPin, label: "USA", value: "Dallas/Plano & Houston/Bellaire, TX", href: null },
  { icon: MapPin, label: "Bangladesh", value: "Banani, Dhaka", href: null },
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-gradient-to-br from-brand-offwhite to-[#e8f4f8] px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Get in Touch</span>
          <h2 className="section-title mx-auto mt-4 mb-4">Request a Quote</h2>
          <p className="mx-auto max-w-[500px] text-[17px] text-[#666]">
            Tell us about your project and we'll get back to you within one business day.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr]">
          {/* Contact info */}
          <ScrollReveal direction="right">
            <h3 className="mb-7 font-display text-[22px] font-bold text-brand-blue">
              Contact Information
            </h3>

            <div className="flex flex-col gap-5">
              {CONTACT_DETAILS.map((contact) => {
                const Icon = contact.icon;
                return (
                  <div key={contact.label} className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-brand-blue">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-[#999]">
                        {contact.label}
                      </div>
                      {contact.href ? (
                        <a href={contact.href} className="text-[15px] font-semibold text-brand-blue">
                          {contact.value}
                        </a>
                      ) : (
                        <span className="text-[15px] font-medium text-[#333]">{contact.value}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 rounded-xl bg-brand-blue p-6 text-white">
              <div className="mb-2 font-display text-base font-bold">Business Hours</div>
              <div className="text-sm leading-[1.8] text-white/85">
                Monday – Friday: 8:00 AM – 6:00 PM CST
                <br />
                Saturday: By Appointment
                <br />
                After-hours support available
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="left" delay={0.1}>
            <div className="rounded-2xl bg-white p-8 shadow-[0_8px_32px_rgba(0,0,0,0.08)] sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center"
                  >
                    <div className="mb-4 text-5xl">✅</div>
                    <h3 className="mb-3 font-display text-[22px] font-bold text-brand-blue">
                      Message Received!
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#666]">
                      Thanks for reaching out. We'll get back to you within one business day to
                      discuss your project.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-semibold text-[#333]">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="John Smith"
                          className="w-full rounded-lg border border-[#E5E7EB] px-3.5 py-3 text-[15px] outline-none transition-colors duration-200 focus:border-brand-teal"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[13px] font-semibold text-[#333]">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-[#E5E7EB] px-3.5 py-3 text-[15px] outline-none transition-colors duration-200 focus:border-brand-teal"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-[#333]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(555) 000-0000"
                        className="w-full rounded-lg border border-[#E5E7EB] px-3.5 py-3 text-[15px] outline-none transition-colors duration-200 focus:border-brand-teal"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-[#333]">
                        Service Needed *
                      </label>
                      <select
                        required
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full cursor-pointer rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-3 text-[15px] outline-none transition-colors duration-200 focus:border-brand-teal"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[13px] font-semibold text-[#333]">
                        Project Details *
                      </label>
                      <textarea
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about your project, location, timeline, and any specific requirements..."
                        rows={5}
                        className="w-full resize-y rounded-lg border border-[#E5E7EB] px-3.5 py-3 text-[15px] outline-none transition-colors duration-200 focus:border-brand-teal"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2.5 rounded-lg bg-brand-orange px-8 py-4 text-base font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_8px_25px_rgba(255,153,0,0.4)]"
                    >
                      <Send size={18} />
                      Send Quote Request
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
