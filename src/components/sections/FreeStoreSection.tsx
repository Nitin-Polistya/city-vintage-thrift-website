"use client";

import { BUSINESS_INFO } from "@/data/business";
import { motion } from "framer-motion";
import { HeartHandshake, ShieldAlert, ArrowUpRight, Gift, Users } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";

export default function FreeStoreSection() {
  return (
    <section id="free-store" className="py-24 bg-[#263B32] text-white relative overflow-hidden">
      {/* Decorative Warm Backing Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B55D3D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C69B45]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Mission & Core Explanation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FAF6EF]/10 border border-[#FAF6EF]/20 text-[#C69B45] text-xs font-semibold uppercase tracking-widest">
              <HeartHandshake className="w-4 h-4 text-[#B55D3D]" />
              <span>Community Impact Initiative</span>
            </div>

            <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              The Community <br />
              <span className="italic font-normal text-[#C69B45]">Free Store</span> Initiative
            </h2>

            <p className="text-base sm:text-lg text-[#F4EBDD]/85 leading-relaxed font-normal">
              At City Vintage &amp; Thrift LLC, fashion is more than commerce—it is a tool for care. Our store proudly houses a dedicated <strong className="text-white font-semibold">Community Free Store</strong> to ensure essential clothing and warm garments are accessible to local Sheboygan residents in need.
            </p>

            {/* Core Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-full bg-[#B55D3D]/20 flex items-center justify-center text-[#B55D3D]">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="editorial-heading text-xl font-bold text-white">Helping Neighbors</h3>
                <p className="text-xs text-[#F4EBDD]/75 leading-relaxed">
                  Providing dignity and direct support for individuals and families in downtown Sheboygan.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-full bg-[#C69B45]/20 flex items-center justify-center text-[#C69B45]">
                  <Gift className="w-5 h-5" />
                </div>
                <h3 className="editorial-heading text-xl font-bold text-white">Community Support</h3>
                <p className="text-xs text-[#F4EBDD]/75 leading-relaxed">
                  Welcoming community donations and solidarity to foster a caring local ecosystem.
                </p>
              </div>
            </div>

            {/* Important Note Box: Directing to Social Media for Real-Time Event Updates */}
            <div className="p-5 rounded-2xl bg-[#B55D3D]/15 border border-[#B55D3D]/30 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#C69B45]">
                <ShieldAlert className="w-4 h-4 text-[#B55D3D]" />
                <span>Current Updates &amp; Schedules</span>
              </div>
              <p className="text-xs sm:text-sm text-[#F4EBDD]/90 leading-relaxed font-normal">
                Because community needs and donation drives fluctuate throughout the season, current schedules, accepted items, and drop-off announcements are posted directly to our social media channels.
              </p>
            </div>

            {/* Call to Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#272421] bg-[#F4EBDD] hover:bg-[#C69B45] rounded-full transition-all duration-300 shadow-md group"
              >
                <InstagramIcon className="w-4 h-4 mr-2 text-[#B55D3D] group-hover:text-[#272421]" />
                <span>Check Instagram Updates</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </a>

              <a
                href={BUSINESS_INFO.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white border border-white/30 hover:bg-white/10 rounded-full transition-colors"
              >
                <FacebookIcon className="w-4 h-4 mr-2 text-[#748A91]" />
                <span>Follow Facebook Page</span>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Visual Feature Highlight Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative p-8 rounded-3xl bg-[#1B2B24] border border-white/15 shadow-2xl space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-[#B55D3D] flex items-center justify-center text-white shadow-lg">
                <HeartHandshake className="w-8 h-8" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C69B45]">
                  Downtown Sheboygan Program
                </span>
                <h3 className="editorial-heading text-3xl font-bold text-white mt-1">
                  “No One Goes Without”
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#F4EBDD]/80 leading-relaxed">
                Whether you need warm winter outerwear, everyday essentials, or want to contribute to local mutual aid, our doors are open. Visit us on North 8th Street to learn how you can participate.
              </p>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <span className="text-xs font-bold text-white block">Visit Us in Person:</span>
                <span className="text-xs text-[#C69B45] font-semibold block">{BUSINESS_INFO.address.full}</span>
                <span className="text-[11px] text-[#F4EBDD]/70 block">Tuesday – Saturday: 10:00 AM – 6:00 PM</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
