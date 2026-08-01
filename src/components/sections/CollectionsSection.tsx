"use client";

import Image from "next/image";
import { FEATURED_COLLECTIONS } from "@/data/collections";
import { motion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";

export default function CollectionsSection() {
  return (
    <section id="collections" className="py-24 bg-[#F4EBDD] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#263B32]">
              Style Categories
            </span>
            <h2 className="editorial-heading text-4xl sm:text-5xl font-bold text-[#272421]">
              Featured <span className="italic font-normal text-[#B55D3D]">Collections</span>
            </h2>
          </div>
          <p className="text-sm text-[#272421]/70 max-w-md">
            Explore 9 style category concepts showcasing vintage aesthetic inspiration, tailored silhouettes, and secondhand apparel ideas.
          </p>
        </div>

        {/* Visible Demonstration Notice */}
        <div className="mb-12 p-4 rounded-xl bg-[#FAF6EF] border border-[#263B32]/15 flex items-center space-x-3 text-xs text-[#272421]/80 shadow-sm">
          <Info className="w-4 h-4 text-[#B55D3D] flex-shrink-0" />
          <span>
            <strong>Note:</strong> Demonstration photography is used for this website concept. Products shown are not confirmed current City Vintage &amp; Thrift inventory.
          </span>
        </div>

        {/* Collections Grid (3x3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_COLLECTIONS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              className="group relative bg-[#FAF6EF] rounded-2xl overflow-hidden border border-[#263B32]/10 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
            >
              {/* Image Container with Local Images */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#263B32]/10">
                <Image
                  src={item.image}
                  alt={`${item.title} demonstration concept image`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#272421]/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                <div className="absolute top-4 left-4 bg-[#FAF6EF]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#263B32]/10 text-[10px] font-bold uppercase tracking-wider text-[#263B32]">
                  {item.era}
                </div>

                <div className="absolute top-4 right-4 bg-[#B55D3D] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow">
                  {item.tag}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#B55D3D]">
                    {item.category}
                  </span>
                  <h3 className="editorial-heading text-2xl font-bold text-[#272421] group-hover:text-[#B55D3D] transition-colors mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#272421]/75 leading-relaxed mt-2 font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#263B32]/10 flex items-center justify-between text-xs font-semibold text-[#263B32] group-hover:text-[#B55D3D] transition-colors">
                  <span>Inventory changes regularly</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
