"use client";

import { BUSINESS_INFO } from "@/data/business";
import { motion } from "framer-motion";
import { MapPin, Sparkles, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";

export default function FinalCTASection() {
  return (
    <section className="py-24 bg-[#263B32] text-white relative overflow-hidden">
      {/* Editorial Decorative Background Details */}
      <div className="absolute inset-0 bg-[radial-gradient(#F4EBDD_0.6px,transparent_0.6px)] [background-size:32px_32px] opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B55D3D]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        {/* Magazine Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#FAF6EF]/10 border border-[#FAF6EF]/20 text-[#C69B45] text-xs font-semibold uppercase tracking-widest"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#B55D3D]" />
          <span>Downtown Sheboygan Destination</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="editorial-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]"
        >
          Come Find Something <br />
          <span className="italic font-normal text-[#C69B45]">With a Story</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#F4EBDD]/85 max-w-xl mx-auto font-normal leading-relaxed"
        >
          Step into our Sheboygan storefront at 1131 N 8th St to discover vintage treasures, support local sustainability, and experience community care.
        </motion.p>

        {/* Buttons Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-4 flex flex-wrap items-center justify-center gap-5"
        >
          {/* Button 1: Visit the Store */}
          <a
            href="#visit"
            className="inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#272421] bg-[#F4EBDD] hover:bg-[#C69B45] hover:text-white rounded-full transition-all duration-300 shadow-xl hover:-translate-y-0.5 group"
          >
            <MapPin className="w-4 h-4 mr-2 text-[#B55D3D] group-hover:text-white transition-colors" />
            <span>Visit the Store</span>
            <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Button 2: Follow on Instagram */}
          <a
            href={BUSINESS_INFO.socials.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-white border-2 border-white/30 hover:border-white hover:bg-white/10 rounded-full transition-all duration-300 group"
          >
            <InstagramIcon className="w-4 h-4 mr-2 text-[#B55D3D] group-hover:rotate-12 transition-transform" />
            <span>Follow on Instagram</span>
          </a>
        </motion.div>

        {/* Store Hours Footnote */}
        <div className="pt-8 text-xs text-[#F4EBDD]/60 font-medium">
          Open Tuesday – Saturday • 10:00 AM – 6:00 PM • Closed Sun &amp; Mon
        </div>

      </div>
    </section>
  );
}
