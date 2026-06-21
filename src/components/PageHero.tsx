import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue via-brand-blue-light to-brand-teal pt-[120px] pb-16 md:pb-20">
      {/* Decorative network-line pattern */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#ffffff" />
            <path d="M0 24 H48 M24 0 V48" stroke="#ffffff" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow text-white/90">{eyebrow}</div>
          <h1 className="mt-5 max-w-2xl font-display text-[clamp(28px,4vw,46px)] font-extrabold leading-[1.15] text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">{description}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
