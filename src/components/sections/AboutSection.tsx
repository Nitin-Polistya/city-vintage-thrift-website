"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shirt, Sparkles, HeartHandshake, ShieldCheck, Smile } from "lucide-react";

export default function AboutSection() {
  const pillars = [
    {
      icon: Shirt,
      title: "Secondhand Fashion",
      description: "Carefully chosen pre-loved apparel celebrating timeless styles and individual expression.",
    },
    {
      icon: ShieldCheck,
      title: "Distinctive Quality",
      description: "Apparel inspected for classic tailored features, interesting fabrics, and enduring design.",
    },
    {
      icon: Sparkles,
      title: "Sustainable Fashion Choice",
      description: "Keeping usable garments in active circulation to lessen demand for new manufacturing.",
    },
    {
      icon: HeartHandshake,
      title: "Community Roots",
      description: "Supporting downtown Sheboygan through local presence and Community Free Store updates.",
    },
    {
      icon: Smile,
      title: "Welcoming Atmosphere",
      description: "An inclusive environment on 8th Street where everyone is invited to explore secondhand fashion.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF6EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B55D3D]">
            Our Store Vision
          </span>
          <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#272421]">
            Thoughtfully Curated. <br />
            <span className="italic font-normal text-[#263B32]">Community Rooted.</span>
          </h2>
          <div className="w-16 h-0.5 bg-[#B55D3D] mx-auto rounded-full" />
          <p className="text-base sm:text-lg text-[#272421]/80 leading-relaxed font-normal pt-2">
            Located at 1131 North 8th Street in downtown Sheboygan, City Vintage &amp; Thrift LLC brings together secondhand apparel, creative reuse concepts, and local community support initiatives.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image Collage with Local Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg bg-[#263B32]/10">
                <Image
                  src="/images/about-vintage-store-1.jpg"
                  alt="Secondhand clothing racks demonstration image"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg mt-8 bg-[#263B32]/10">
                <Image
                  src="/images/about-vintage-store-2.jpg"
                  alt="Vintage jacket detail demonstration image"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#263B32] text-white p-6 rounded-2xl shadow-xl text-center border-4 border-[#FAF6EF]">
              <span className="editorial-heading text-2xl font-bold block text-[#C69B45]">SHEBOYGAN</span>
              <span className="text-[10px] uppercase tracking-widest text-white/90">Downtown Vintage Concept</span>
            </div>
          </motion.div>

          {/* Right Column: Key Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 space-y-4"
          >
            {pillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="p-5 rounded-xl bg-[#F4EBDD] border border-[#263B32]/10 hover:border-[#B55D3D]/30 transition-all duration-300 group flex items-start space-x-4 shadow-sm hover:shadow"
                >
                  <div className="p-3 rounded-lg bg-[#263B32]/10 text-[#263B32] group-hover:bg-[#B55D3D] group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="editorial-heading text-xl font-bold text-[#272421] group-hover:text-[#B55D3D] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#272421]/75 leading-relaxed mt-1 font-normal">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
