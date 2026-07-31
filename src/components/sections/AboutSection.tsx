"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shirt, Sparkles, HeartHandshake, ShieldCheck, Smile } from "lucide-react";

export default function AboutSection() {
  const pillars = [
    {
      icon: Shirt,
      title: "Secondhand Fashion",
      description: "Carefully selected pre-loved apparel that honors original craftsmanship and timeless style.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Pieces",
      description: "Inspected for durable construction, natural fabrics, and lasting wearability.",
    },
    {
      icon: Sparkles,
      title: "Sustainability",
      description: "Promoting circular fashion to reduce textile waste and lessen environmental impact.",
    },
    {
      icon: HeartHandshake,
      title: "Community First",
      description: "Supporting downtown Sheboygan through our local Free Store program and neighborhood outreach.",
    },
    {
      icon: Smile,
      title: "Welcoming Atmosphere",
      description: "An inclusive, creative environment where everyone is invited to discover something special.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF6EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B55D3D]">
            Our Philosophy
          </span>
          <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#272421]">
            Thoughtfully Curated. <br />
            <span className="italic font-normal text-[#263B32]">Community Rooted.</span>
          </h2>
          <div className="w-16 h-0.5 bg-[#B55D3D] mx-auto rounded-full" />
          <p className="text-base sm:text-lg text-[#272421]/80 leading-relaxed font-normal pt-2">
            Located on North 8th Street in downtown Sheboygan, City Vintage &amp; Thrift LLC was created around a simple belief: fashion should express individuality, protect our planet, and uplift our neighbors.
          </p>
        </div>

        {/* Grid: Visual Editorial Layout + Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80"
                  alt="Curated Vintage Clothing Racks"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg mt-8">
                <Image
                  src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80"
                  alt="Vintage Leather Outerwear Detail"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Decorative Central Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#263B32] text-white p-6 rounded-2xl shadow-xl text-center border-4 border-[#FAF6EF]">
              <span className="editorial-heading text-3xl font-bold block text-[#C69B45]">SHEBOYGAN</span>
              <span className="text-[10px] uppercase tracking-widest text-white/90">Downtown Vintage Destination</span>
            </div>
          </motion.div>

          {/* Right Column: Key Pillars List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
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
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
