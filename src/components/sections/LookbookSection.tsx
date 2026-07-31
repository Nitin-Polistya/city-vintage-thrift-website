"use client";

import { useState } from "react";
import Image from "next/image";
import { LOOKBOOK_ITEMS, LookbookItem } from "@/data/lookbook";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Sparkles } from "lucide-react";
import LookbookModal from "@/components/ui/LookbookModal";

const CATEGORIES = ["All", "Outerwear", "Denim", "Accessories", "Statement", "Seasonal"] as const;

export default function LookbookSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<LookbookItem | null>(null);

  const filteredItems = activeCategory === "All"
    ? LOOKBOOK_ITEMS
    : LOOKBOOK_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="lookbook" className="py-24 bg-[#FAF6EF] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Description */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#263B32]/10 text-[#263B32] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#B55D3D]" />
            <span>Fashion Magazine Inspired</span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-5xl font-bold text-[#272421]">
            Editorial <span className="italic font-normal text-[#B55D3D]">Lookbook</span> Gallery
          </h2>
          <p className="text-sm sm:text-base text-[#272421]/75 max-w-xl mx-auto">
            A visual showcase celebrating vintage silhouettes, creative styling, and timeless fashion photography. Click any look to inspect in high resolution.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#263B32] text-white shadow-md scale-105"
                  : "bg-[#F4EBDD] text-[#272421]/80 hover:bg-[#263B32]/10 hover:text-[#272421]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Display */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setSelectedItem(item)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 bg-[#263B32]/5 ${
                  item.aspectRatio === "tall" ? "sm:row-span-2 aspect-[3/5]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Gradient Hover Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#272421]/90 via-[#272421]/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

                {/* Floating Category Badge */}
                <div className="absolute top-4 left-4 bg-[#FAF6EF]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#263B32] shadow">
                  {item.category}
                </div>

                {/* Expand Icon on Hover */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom Title Overlay */}
                <div className="absolute bottom-5 left-5 right-5 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C69B45]">
                    Look #{item.id.replace("look-", "")}
                  </span>
                  <h3 className="editorial-heading text-xl font-bold text-white mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <LookbookModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      </div>
    </section>
  );
}
