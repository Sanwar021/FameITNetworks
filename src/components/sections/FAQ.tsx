import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white px-6 py-20 font-body">
      <div className="mx-auto max-w-[800px]">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">FAQ</span>
          <h2 className="section-title mx-auto mt-4 mb-4">Frequently Asked Questions</h2>
          <p className="text-[17px] text-[#666]">Answers to the questions we hear most often.</p>
        </ScrollReveal>

        <StaggerGroup className="flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <StaggerItem key={faq.q}>
                <div
                  className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen ? "border-brand-teal" : "border-[#E5E7EB]"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-200 ${
                      isOpen ? "bg-brand-teal/5" : "bg-white"
                    }`}
                  >
                    <span
                      className={`font-display text-base font-semibold transition-colors duration-200 ${
                        isOpen ? "text-brand-teal" : "text-brand-blue"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`ml-3 flex-shrink-0 ${isOpen ? "text-brand-teal" : "text-[#999]"}`}
                    >
                      <ChevronDown size={20} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden bg-brand-teal/[0.03]"
                      >
                        <p className="m-0 px-6 pb-5 text-[15px] leading-relaxed text-[#555]">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
