"use client";

import { SUSTAINABILITY_PILLARS } from "@/data/sustainability";
import { motion } from "framer-motion";
import { Leaf, Trash2, RotateCcw, Sparkles, HeartHandshake, Scissors } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Trash2,
  RotateCcw,
  Sparkles,
  HeartHandshake,
  Scissors,
};

export default function SustainabilitySection() {
  return (
    <section id="sustainability" className="py-24 bg-[#FAF6EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#263B32]/10 text-[#263B32] text-xs font-semibold uppercase tracking-widest">
            <Leaf className="w-3.5 h-3.5 text-[#263B32]" />
            <span>Secondhand Stewardship</span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-5xl font-bold text-[#272421]">
            Circular Fashion &amp; <span className="italic font-normal text-[#B55D3D]">Sustainability</span>
          </h2>
          <p className="text-sm sm:text-base text-[#272421]/80 max-w-2xl mx-auto">
            Choosing secondhand clothing can help keep usable garments in circulation and may reduce demand for newly manufactured items.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SUSTAINABILITY_PILLARS.map((pillar, idx) => {
            const IconComp = ICON_MAP[pillar.iconName] || Leaf;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="p-8 rounded-2xl bg-[#F4EBDD] border border-[#263B32]/10 shadow-sm hover:shadow-xl transition-all duration-300 group space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#263B32] text-white flex items-center justify-center group-hover:bg-[#B55D3D] transition-colors duration-300 shadow">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="editorial-heading text-2xl font-bold text-[#272421] group-hover:text-[#B55D3D] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#272421]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#263B32]/10 flex items-center text-xs font-bold text-[#263B32]">
                  <span className="w-2 h-2 rounded-full bg-[#B55D3D] mr-2" />
                  <span>{pillar.impact}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Balanced Stewardship Summary Box */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-[#263B32] text-white shadow-xl relative overflow-hidden text-center max-w-4xl mx-auto space-y-3">
          <h3 className="editorial-heading text-2xl sm:text-3xl font-bold text-[#C69B45]">
            Mindful Wardrobe Choices
          </h3>
          <p className="text-xs sm:text-sm text-[#F4EBDD]/90 max-w-2xl mx-auto leading-relaxed font-normal">
            Quality varies by item, but many shoppers value vintage clothing for distinctive materials, construction, and design. Creative reuse and upcycling can extend the useful life of existing garments.
          </p>
        </div>

      </div>
    </section>
  );
}
