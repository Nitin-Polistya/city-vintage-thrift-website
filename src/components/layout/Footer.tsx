import Link from "next/link";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/business";
import { MapPin, Mail, Clock, ShieldAlert } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-[#272421] text-[#F4EBDD] pt-16 pb-12 border-t border-[#263B32]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block group">
              <span className="editorial-heading text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-[#B55D3D] transition-colors">
                CITY VINTAGE
              </span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-[#C69B45] font-semibold -mt-1">
                &amp; Thrift LLC • Sheboygan, WI
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-[#F4EBDD]/75 leading-relaxed max-w-md font-normal">
              {BUSINESS_INFO.description}
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={BUSINESS_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#B55D3D] text-white transition-colors duration-300"
                aria-label="Instagram page"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INFO.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#748A91] text-white transition-colors duration-300"
                aria-label="Facebook page"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="editorial-heading text-lg font-bold text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#F4EBDD]/80 hover:text-[#C69B45] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="editorial-heading text-lg font-bold text-white uppercase tracking-wider">
              Store Details
            </h4>
            <div className="space-y-2.5 text-xs text-[#F4EBDD]/80">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#B55D3D] flex-shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address.full}</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#C69B45] flex-shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:underline">
                  {BUSINESS_INFO.email}
                </a>
              </div>

              <div className="flex items-start space-x-2.5 pt-1">
                <Clock className="w-4 h-4 text-[#748A91] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-white">Publicly Listed Hours:</span>
                  <span>Wed – Sun: 9:00 AM – 5:00 PM</span>
                  <span className="block text-white/50">Mon &amp; Tue: Closed</span>
                  <span className="block text-[#C69B45] text-[10px] mt-0.5">Please confirm before visiting.</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* PROMINENT MANDATORY DISCLAIMER BOX */}
        <div className="p-5 rounded-2xl bg-white/5 border border-[#B55D3D]/40 text-center space-y-1.5 backdrop-blur-sm">
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#B55D3D]">
            <ShieldAlert className="w-4 h-4" />
            <span>Portfolio Demonstration Notice</span>
          </div>
          <p className="text-xs sm:text-sm text-[#F4EBDD]/90 max-w-3xl mx-auto leading-relaxed font-medium">
            &ldquo;{BUSINESS_INFO.disclaimer}&rdquo;
          </p>
        </div>

        {/* Bottom Copyright - Item 8 Rule Check */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F4EBDD]/60 gap-4">
          <p>{BUSINESS_INFO.copyright}</p>
          <p className="text-right">Designed &amp; Developed with Next.js 16, Tailwind CSS &amp; Framer Motion.</p>
        </div>

      </div>
    </footer>
  );
}
