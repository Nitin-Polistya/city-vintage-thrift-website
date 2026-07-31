"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/faq";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#F4EBDD] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#263B32]/10 text-[#263B32] text-xs font-semibold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-[#B55D3D]" />
            <span>Publicly Confirmed Information</span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-5xl font-bold text-[#272421]">
            Frequently Asked <span className="italic font-normal text-[#B55D3D]">Questions</span>
          </h2>
          <p className="text-sm text-[#272421]/75 max-w-md mx-auto">
            Clear answers regarding our Sheboygan store location, confirmed operating hours, and community programs.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="rounded-2xl bg-[#FAF6EF] border border-[#263B32]/10 overflow-hidden shadow-sm hover:shadow transition-shadow"
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#B55D3D] bg-[#B55D3D]/10 px-2.5 py-1 rounded-md">
                      {item.category}
                    </span>
                    <h3 className="editorial-heading text-lg sm:text-xl font-bold text-[#272421]">
                      {item.question}
                    </h3>
                  </div>
                  <div className={`p-2 rounded-full bg-[#263B32]/5 text-[#263B32] transition-transform duration-300 ${isOpen ? "rotate-180 bg-[#263B32] text-white" : ""}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-[#272421]/80 leading-relaxed border-t border-[#263B32]/10 font-normal">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
