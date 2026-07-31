"use client";

import { WHY_VINTAGE_FEATURES } from "@/data/whyVintage";
import { motion } from "framer-motion";
import { Sparkles, Tag, Leaf, ShieldCheck, Users } from "lucide-react";

const ICON_COMPONENTS: Record<string, React.ElementType> = {
  Sparkles,
  Tag,
  Leaf,
  ShieldCheck,
  Users,
};

export default function WhyVintageSection() {
  return (
    <section id="why-vintage" className="py-24 bg-[#F4EBDD] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B55D3D]">
            The Vintage Advantage
          </span>
          <h2 className="editorial-heading text-4xl sm:text-5xl font-bold text-[#272421]">
            Why Shop <span className="italic font-normal text-[#263B32]">Vintage &amp; Secondhand</span>?
          </h2>
          <p className="text-sm sm:text-base text-[#272421]/80 max-w-xl mx-auto">
            Discover why conscious fashion enthusiasts in Sheboygan choose pre-loved vintage over fast fashion mass production.
          </p>
        </div>

        {/* Features Icon Cards (5 Cards Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_VINTAGE_FEATURES.map((feature, idx) => {
            const IconComp = ICON_COMPONENTS[feature.icon] || Sparkles;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className={`p-8 rounded-2xl bg-[#FAF6EF] border border-[#263B32]/10 shadow-sm hover:shadow-xl transition-all duration-300 group space-y-4 flex flex-col justify-between ${
                  idx === 3 || idx === 4 ? "lg:col-span-1" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#263B32]/10 text-[#263B32] group-hover:bg-[#B55D3D] group-hover:text-white transition-colors duration-300 flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B55D3D] bg-[#B55D3D]/10 px-3 py-1 rounded-full">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="editorial-heading text-2xl font-bold text-[#272421] group-hover:text-[#B55D3D] transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#272421]/75 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#263B32]/10 text-xs font-semibold text-[#263B32] group-hover:text-[#B55D3D] transition-colors">
                  Curated for Sheboygan shoppers →
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
