"use client";

import { BUSINESS_INFO } from "@/data/business";
import { motion } from "framer-motion";
import { HeartHandshake, ShieldAlert, ArrowUpRight, Gift, Users, Mail } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";

export default function FreeStoreSection() {
  return (
    <section id="free-store" className="py-24 bg-[#263B32] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B55D3D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C69B45]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Factual & Safe Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FAF6EF]/10 border border-[#FAF6EF]/20 text-[#C69B45] text-xs font-semibold uppercase tracking-widest">
              <HeartHandshake className="w-4 h-4 text-[#B55D3D]" />
              <span>Community Support Initiative</span>
            </div>

            <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              The Community <br />
              <span className="italic font-normal text-[#C69B45]">Free Store</span> Program
            </h2>

            {/* Safe Copy directly matching instructions */}
            <p className="text-base sm:text-lg text-[#F4EBDD]/90 leading-relaxed font-normal">
              City Vintage &amp; Thrift publicly shares updates about its Community Free Store, a community-support initiative connected with clothing and shoe donations. Event dates, donation needs, availability, and participation details may change, so visitors should check the business’s current Instagram or Facebook updates or contact the store directly.
            </p>

            {/* Visible Mandatory Information Notice */}
            <div className="p-5 rounded-2xl bg-[#B55D3D]/20 border border-[#B55D3D]/40 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#C69B45]">
                <ShieldAlert className="w-4 h-4 text-[#B55D3D]" />
                <span>Notice to Visitors &amp; Donors</span>
              </div>
              <p className="text-xs sm:text-sm text-[#F4EBDD]/95 leading-relaxed font-medium">
                Community Free Store schedules, accepted donations, and assistance details must be confirmed directly with the business.
              </p>
            </div>

            {/* Core Overview Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-full bg-[#B55D3D]/20 flex items-center justify-center text-[#B55D3D]">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="editorial-heading text-xl font-bold text-white">Community Outreach</h3>
                <p className="text-xs text-[#F4EBDD]/75 leading-relaxed">
                  Connecting donated items with local residents through community drives and social announcements.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-full bg-[#C69B45]/20 flex items-center justify-center text-[#C69B45]">
                  <Gift className="w-5 h-5" />
                </div>
                <h3 className="editorial-heading text-xl font-bold text-white">Donation Updates</h3>
                <p className="text-xs text-[#F4EBDD]/75 leading-relaxed">
                  Specific clothing donation drop-offs are announced on official social channels as needs arise.
                </p>
              </div>
            </div>

            {/* Required Action Buttons */}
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
                <span>Follow Facebook</span>
              </a>

              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white border border-white/30 hover:bg-white/10 rounded-full transition-colors"
              >
                <Mail className="w-4 h-4 mr-2 text-[#C69B45]" />
                <span>Send an Email</span>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Information Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative p-8 rounded-3xl bg-[#1B2B24] border border-white/15 shadow-2xl space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-[#B55D3D] flex items-center justify-center text-white shadow-lg">
                <HeartHandshake className="w-7 h-7" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C69B45]">
                  Community Program Information
                </span>
                <h3 className="editorial-heading text-3xl font-bold text-white mt-1">
                  Social &amp; In-Store Updates
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#F4EBDD]/80 leading-relaxed font-normal">
                To check upcoming Community Free Store dates, current accepted clothing items, or donation drive rules, please view daily updates posted on Instagram and Facebook or email the store.
              </p>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <span className="text-xs font-bold text-white block">Contact Information:</span>
                <span className="text-xs text-[#C69B45] font-semibold block">{BUSINESS_INFO.email}</span>
                <span className="text-[11px] text-[#F4EBDD]/70 block">{BUSINESS_INFO.address.full}</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
