"use client";

import Image from "next/image";
import { BUSINESS_INFO } from "@/data/business";
import { motion } from "framer-motion";
import { MapPin, ArrowDownRight, Sparkles, Compass } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center overflow-hidden bg-[#F4EBDD]">
      {/* Background Subtle Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#263B32_0.7px,transparent_0.7px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 lg:pr-6"
          >
            {/* Tag */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#263B32]/10 border border-[#263B32]/15 text-[#263B32] text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#B55D3D]" />
              <span>Downtown Sheboygan, WI • Secondhand Style</span>
            </div>

            {/* Main Headline */}
            <h1 className="editorial-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#272421] leading-[1.05]">
              Vintage Style <br />
              <span className="italic font-normal text-[#B55D3D] underline decoration-[#C69B45]/40 decoration-wavy decoration-1 underline-offset-8">
                With a Story
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#272421]/80 max-w-xl font-normal leading-relaxed">
              Discover thoughtfully curated vintage clothing, accessories, and one-of-a-kind finds while supporting sustainability and community in downtown Sheboygan.
            </p>

            {/* CTAs Button Group */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#visit"
                className="inline-flex items-center justify-center px-7 py-4 text-xs font-bold uppercase tracking-widest text-white bg-[#263B32] hover:bg-[#1B2B24] rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group"
              >
                <MapPin className="w-4 h-4 mr-2 text-[#C69B45] group-hover:scale-110 transition-transform" />
                <span>Visit the Store</span>
              </a>

              <a
                href="#collections"
                className="inline-flex items-center justify-center px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#272421] bg-transparent border-2 border-[#263B32] hover:bg-[#263B32] hover:text-white rounded-full transition-all duration-300 group"
              >
                <Compass className="w-4 h-4 mr-2 text-[#B55D3D] group-hover:text-white transition-colors" />
                <span>Explore the Collection</span>
              </a>

              <a
                href={BUSINESS_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#B55D3D] hover:text-[#272421] transition-colors group"
              >
                <InstagramIcon className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                <span>Follow on Instagram</span>
              </a>
            </div>

            {/* Quick Location & Correct Hours Highlights */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-[#263B32]/15">
              <div>
                <span className="block text-xl sm:text-2xl font-bold editorial-heading text-[#263B32]">1131 N 8th St</span>
                <span className="text-xs uppercase tracking-wider text-[#272421]/70">Sheboygan, WI</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-bold editorial-heading text-[#B55D3D]">Wed – Sun</span>
                <span className="text-xs uppercase tracking-wider text-[#272421]/70">9:00 AM – 5:00 PM</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-bold editorial-heading text-[#673C45]">Community</span>
                <span className="text-xs uppercase tracking-wider text-[#272421]/70">Free Store Initiative</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Local Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#B55D3D]/30 rounded-2xl pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-[#263B32]/10 rounded-2xl pointer-events-none" />

              {/* Main Local Hero Photo */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl group">
                <Image
                  src="/images/hero-vintage-fashion.jpg"
                  alt="Vintage fashion editorial concept for City Vintage & Thrift LLC"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#272421]/80 via-transparent to-transparent opacity-80" />

                <div className="absolute top-6 right-6 bg-[#FAF6EF]/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#263B32]/15 shadow-lg">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#263B32]">
                    Editorial Concept
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#F4EBDD]">
                    <span>Sheboygan Vintage</span>
                    <ArrowDownRight className="w-4 h-4 text-[#C69B45]" />
                  </div>
                  <p className="editorial-heading text-xl italic font-medium text-white">
                    “Every garment carries a history waiting to be worn again.”
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
