import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HERO_STATS } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-gradient-to-br from-brand-offwhite to-[#e8f4f8] pt-[72px] font-body">
      <div className="container-page grid w-full grid-cols-1 items-center gap-12 py-14 md:py-16 lg:grid-cols-2 lg:gap-16">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-teal">
            Professional IT Solutions
          </div>

          <h1 className="mb-6 font-display text-[clamp(28px,4vw,52px)] font-extrabold leading-[1.15] text-brand-blue">
            Reliable IT, Structured Cabling, and CCTV —{" "}
            <span className="text-brand-teal">Delivered Clean, Documented, and Supportable</span>
          </h1>

          <p className="mb-10 max-w-[520px] text-lg leading-relaxed text-[#555]">
            We design and install stable networks, structured cabling, and CCTV — with labeling,
            testing, and documentation so your team can support it confidently.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-block rounded-md bg-brand-orange px-8 py-4 text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(255,153,0,0.4)]"
            >
              Request a Quote
            </Link>
            <Link
              to="/services"
              className="inline-block rounded-md border-2 border-brand-blue px-8 py-4 text-base font-bold text-brand-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-blue hover:text-white"
            >
              View Services
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap gap-8">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-[28px] font-extrabold text-brand-blue">
                  {stat.value}
                </div>
                <div className="text-[13px] font-medium text-[#777]">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,51,102,0.2)]">
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJVCUyMG5ldHdvcmslMjBpbmZyYXN0cnVjdHVyZSUyMHNlcnZlciUyMHJhY2slMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzgxOTQzMTk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Professional IT network infrastructure"
              className="block h-[420px] w-full object-cover md:h-[480px]"
            />
            {/* Overlay badge */}
            <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-brand-blue">
                <span className="text-xl text-brand-orange">✓</span>
              </div>
              <div>
                <div className="text-sm font-bold text-brand-blue">Standards-Based</div>
                <div className="text-xs text-[#777]">Every install documented &amp; tested</div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -right-5 -top-5 -z-10 h-20 w-20 rounded-full bg-brand-orange/15" />
          <div className="absolute -bottom-7 -right-7 -z-10 h-28 w-28 rounded-full bg-brand-teal/10" />
        </motion.div>
      </div>
    </section>
  );
}


