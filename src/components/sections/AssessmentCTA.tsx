import { motion } from "framer-motion";

export function AssessmentCTA() {
  return (
    <section className="bg-brand-offwhite px-6 py-20 font-body">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl rounded-3xl bg-white px-8 py-10 text-center shadow-[0_12px_40px_rgba(0,51,102,0.08)] md:px-12"
        >
          <div className="eyebrow mb-4">Free Assessment</div>
          <h2 className="section-title mx-auto max-w-2xl">Need a Site Walk or Quote?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-[#555]">
            We&apos;ll review your scope, walk the site, and provide a clear recommendation without pressure.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
