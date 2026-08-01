"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/business";
import { Menu, X, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-nav py-3 border-b border-[#263B32]/10 shadow-sm"
          : "bg-[#F4EBDD]/90 py-4 border-b border-[#263B32]/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex flex-col focus:outline-none flex-shrink-0"
            aria-label="City Vintage & Thrift LLC Home"
          >
            <span className="editorial-heading text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-[#272421] group-hover:text-[#B55D3D] transition-colors">
              CITY VINTAGE
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#263B32] font-semibold -mt-1">
              &amp; Thrift LLC • Sheboygan
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest font-medium text-[#272421]/80 hover:text-[#B55D3D] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#B55D3D] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Items */}
          <div className="hidden xl:flex items-center space-x-3.5 flex-shrink-0">
            {/* Hours Pill Badge - Corrected Schedule */}
            <div
              className="flex items-center text-xs font-semibold text-[#263B32] bg-[#263B32]/10 px-3 py-1.5 rounded-full border border-[#263B32]/15"
              title={BUSINESS_INFO.hoursNotice}
            >
              <span className="w-2 h-2 rounded-full bg-[#B55D3D] mr-2 animate-pulse" />
              <span>{BUSINESS_INFO.compactHours}</span>
            </div>

            {/* Instagram Link */}
            <a
              href={BUSINESS_INFO.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#272421] hover:text-[#B55D3D] hover:bg-[#263B32]/5 rounded-full transition-colors"
              aria-label="Visit Instagram page"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            {/* Visit Us CTA Button */}
            <a
              href="#visit"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#263B32] hover:bg-[#B55D3D] rounded-full transition-all duration-300 shadow-sm group"
            >
              <span>Visit Store</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex xl:hidden items-center space-x-2 sm:space-x-3">
            <div className="hidden sm:flex items-center text-[11px] font-semibold text-[#263B32] bg-[#263B32]/10 px-2.5 py-1 rounded-full">
              <span>{BUSINESS_INFO.compactHours}</span>
            </div>
            <a
              href="#visit"
              className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#263B32] rounded-full"
            >
              Visit
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#272421] hover:bg-[#263B32]/10 rounded-lg transition-colors"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="xl:hidden bg-[#F4EBDD] border-b border-[#263B32]/15 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-4 max-w-md mx-auto">
              <div className="grid grid-cols-2 gap-2 pt-1 pb-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#272421] hover:bg-[#263B32]/10 hover:text-[#B55D3D] transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-[#263B32]/10 space-y-2.5 text-xs">
                <div className="flex items-center text-[#263B32] font-medium">
                  <Clock className="w-4 h-4 mr-2 text-[#B55D3D] flex-shrink-0" />
                  <span>Publicly Listed: Wed – Sun 9:00 AM – 5:00 PM</span>
                </div>
                <div className="flex items-center text-[#263B32] font-medium">
                  <MapPin className="w-4 h-4 mr-2 text-[#B55D3D] flex-shrink-0" />
                  <span>{BUSINESS_INFO.address.full}</span>
                </div>

                <div className="pt-2 flex items-center space-x-2">
                  <a
                    href={BUSINESS_INFO.socials.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center space-x-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#272421] bg-[#FAF6EF] border border-[#263B32]/15 rounded-full"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 text-[#B55D3D]" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="#visit"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 inline-flex items-center justify-center space-x-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#263B32] rounded-full"
                  >
                    <span>Visit Store</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
