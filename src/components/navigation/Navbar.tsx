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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "glass-nav py-3.5 border-b border-[#263B32]/10 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex flex-col focus:outline-none"
            aria-label="City Vintage & Thrift Home"
          >
            <span className="editorial-heading text-xl sm:text-2xl font-bold tracking-tight text-[#272421] group-hover:text-[#B55D3D] transition-colors duration-300">
              CITY VINTAGE
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#263B32] font-semibold -mt-1">
              &amp; Thrift LLC • Sheboygan
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest font-medium text-[#272421]/80 hover:text-[#B55D3D] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#B55D3D] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Items */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Hours Pill Badge */}
            <div className="flex items-center text-xs font-medium text-[#263B32] bg-[#263B32]/5 px-3 py-1.5 rounded-full border border-[#263B32]/10">
              <span className="w-2 h-2 rounded-full bg-[#B55D3D] mr-2 animate-pulse" />
              <span>Tue–Sat 10–6</span>
            </div>

            {/* Instagram Link */}
            <a
              href={BUSINESS_INFO.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#272421] hover:text-[#B55D3D] hover:bg-[#263B32]/5 rounded-full transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            {/* Visit Us CTA Button */}
            <a
              href="#visit"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#263B32] hover:bg-[#B55D3D] rounded-full transition-all duration-300 shadow-sm hover:shadow group"
            >
              <span>Visit Store</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-3">
            <a
              href="#visit"
              className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#263B32] rounded-full"
            >
              Visit
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#272421] hover:bg-[#263B32]/5 rounded-lg transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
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
            className="lg:hidden bg-[#F4EBDD] border-b border-[#263B32]/10 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3 max-w-md mx-auto">
              <div className="grid grid-cols-2 gap-2 pt-2 pb-4">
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

              <div className="pt-4 border-t border-[#263B32]/10 space-y-3">
                <div className="flex items-center text-xs font-medium text-[#263B32]">
                  <Clock className="w-4 h-4 mr-2 text-[#B55D3D]" />
                  <span>Tue – Sat: 10:00 AM – 6:00 PM</span>
                </div>
                <div className="flex items-center text-xs font-medium text-[#263B32]">
                  <MapPin className="w-4 h-4 mr-2 text-[#B55D3D]" />
                  <span>{BUSINESS_INFO.address.full}</span>
                </div>

                <div className="flex items-center space-x-3 pt-2">
                  <a
                    href={BUSINESS_INFO.socials.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#272421] bg-[#FAF6EF] border border-[#263B32]/15 rounded-full"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#B55D3D]" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="#visit"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#263B32] rounded-full"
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
