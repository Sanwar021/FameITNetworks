import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-brand-offwhite px-6 pt-[72px] font-body">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="font-display text-[88px] font-extrabold leading-none text-brand-blue">
          404
        </div>
        <h1 className="mb-3 mt-2 font-display text-2xl font-bold text-brand-blue">
          Page not found
        </h1>
        <p className="mx-auto mb-8 max-w-[420px] text-[15px] leading-relaxed text-[#666]">
          The page you're looking for doesn't exist or may have moved. Let's get you back on track.
        </p>
        <Link
          to="/"
          className="inline-block rounded-md bg-brand-orange px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(255,153,0,0.4)]"
        >
          Back to Home
        </Link>
      </motion.div>
    </section>
  );
}
