"use client";

import Image from "next/image";
import { LookbookItem } from "@/data/lookbook";
import { X, Sparkles, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO } from "@/data/business";

interface LookbookModalProps {
  item: LookbookItem | null;
  onClose: () => void;
}

export default function LookbookModal({ item, onClose }: LookbookModalProps) {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#272421]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative bg-[#FAF6EF] rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row border border-[#263B32]/10 z-10"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#272421]/60 text-white hover:bg-[#B55D3D] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Image Display */}
          <div className="relative w-full md:w-3/5 aspect-[4/5] bg-[#263B32]/10">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover object-center"
            />
            <div className="absolute top-4 left-4 bg-[#FAF6EF]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#263B32]">
              {item.category} Look
            </div>
          </div>

          {/* Modal Metadata Info Sidebar */}
          <div className="w-full md:w-2/5 p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#B55D3D]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Editorial Lookbook ’26</span>
              </div>

              <h3 className="editorial-heading text-3xl font-bold text-[#272421]">
                {item.title}
              </h3>

              <p className="text-sm text-[#272421]/80 leading-relaxed font-normal">
                {item.description}
              </p>

              <div className="pt-4 border-t border-[#263B32]/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-[#272421]/60">Style Aesthetic</span>
                  <span className="font-semibold text-[#263B32]">Vintage Editorial</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#272421]/60">Location</span>
                  <span className="font-semibold text-[#263B32]">Sheboygan, WI</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#272421]/60">Availability</span>
                  <span className="font-semibold text-[#B55D3D]">In Store Discovery</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-4 border-t border-[#263B32]/10">
              <a
                href="#visit"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white bg-[#263B32] hover:bg-[#B55D3D] rounded-full transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#C69B45]" />
                <span>Find Similar at 1131 N 8th St</span>
              </a>

              <a
                href={BUSINESS_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#272421] bg-[#F4EBDD] border border-[#263B32]/15 hover:border-[#B55D3D] rounded-full transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#B55D3D]" />
                <span>View Daily Drops on IG</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
