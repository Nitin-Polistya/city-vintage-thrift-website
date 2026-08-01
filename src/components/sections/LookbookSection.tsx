"use client";

import { useState } from "react";
import Image from "next/image";
import { LOOKBOOK_ITEMS, LookbookItem } from "@/data/lookbook";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Sparkles, Info } from "lucide-react";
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
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-8">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#263B32]/10 text-[#263B32] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#B55D3D]" />
            <span>Fashion Style Inspiration</span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-5xl font-bold text-[#272421]">
            Editorial <span className="italic font-normal text-[#B55D3D]">Lookbook</span> Gallery
          </h2>
          <p className="text-sm sm:text-base text-[#272421]/75 max-w-xl mx-auto">
            A visual showcase celebrating vintage silhouettes, creative styling, and timeless fashion inspiration. Click any concept to view in detail.
          </p>
        </div>

        {/* Visible Demonstration Notice */}
        <div className="mb-10 max-w-3xl mx-auto p-4 rounded-xl bg-[#F4EBDD] border border-[#263B32]/15 flex items-center space-x-3 text-xs text-[#272421]/80 shadow-sm">
          <Info className="w-4 h-4 text-[#B55D3D] flex-shrink-0" />
          <span>
            <strong>Demonstration Note:</strong> Photography is used for concept demonstration purposes only. Items shown are not confirmed active store inventory.
          </span>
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

        {/* Masonry Display Container */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 [column-gap:1.5rem]">
          <AnimatePresence>
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`break-inside-avoid mb-6 w-full inline-block group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 bg-[#263B32]/10 ${
                  item.aspectRatio === "tall"
                    ? "aspect-[3/5]"
                    : item.aspectRatio === "square"
                    ? "aspect-square"
                    : item.aspectRatio === "landscape"
                    ? "aspect-[4/3]"
                    : "aspect-[4/5]"
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} demonstration concept image`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#272421]/90 via-[#272421]/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

                  <div className="absolute top-4 left-4 bg-[#FAF6EF]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#263B32] shadow">
                    {item.category} Concept
                  </div>

                  <div className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C69B45]">
                      Concept #{item.id.replace("look-", "")}
                    </span>
                    <h3 className="editorial-heading text-xl font-bold text-white mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </article>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <LookbookModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      </div>
    </section>
  );
}
