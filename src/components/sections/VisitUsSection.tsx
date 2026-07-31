"use client";

import { BUSINESS_INFO } from "@/data/business";
import { motion } from "framer-motion";
import { MapPin, Clock, Mail, Navigation, Compass, ExternalLink, Info } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";

export default function VisitUsSection() {
  return (
    <section id="visit" className="py-24 bg-[#FAF6EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#263B32]">
            Store Location &amp; Hours
          </span>
          <h2 className="editorial-heading text-4xl sm:text-5xl font-bold text-[#272421]">
            Visit Us in <span className="italic font-normal text-[#B55D3D]">Downtown Sheboygan</span>
          </h2>
          <p className="text-sm sm:text-base text-[#272421]/80 max-w-lg mx-auto">
            We are located on North 8th Street in the heart of downtown Sheboygan, WI. Please confirm hours before visiting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Address Card */}
            <div className="p-6 rounded-2xl bg-[#F4EBDD] border border-[#263B32]/10 shadow-sm space-y-3">
              <div className="flex items-center space-x-3 text-[#B55D3D]">
                <MapPin className="w-5 h-5" />
                <h3 className="editorial-heading text-xl font-bold text-[#272421]">Store Address</h3>
              </div>
              <p className="text-sm text-[#272421]/85 font-medium pl-8">
                {BUSINESS_INFO.address.full}
              </p>
              <div className="pl-8 pt-1">
                <a
                  href={BUSINESS_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#263B32] hover:text-[#B55D3D] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 mr-1" />
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </div>

            {/* Store Hours Card with Confirmed Hours & Notice */}
            <div className="p-6 rounded-2xl bg-[#F4EBDD] border border-[#263B32]/10 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-[#263B32]">
                  <Clock className="w-5 h-5 text-[#B55D3D]" />
                  <h3 className="editorial-heading text-xl font-bold text-[#272421]">Store Hours</h3>
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm pl-8">
                {BUSINESS_INFO.hours.map((h) => (
                  <div key={h.days} className="flex justify-between py-1 border-b border-[#263B32]/10">
                    <span className="font-semibold text-[#272421]">{h.days}</span>
                    <span className="text-[#263B32] font-medium">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 pl-8 flex items-center text-[11px] font-semibold text-[#B55D3D]">
                <Info className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
                <span>{BUSINESS_INFO.hoursNotice}</span>
              </div>
            </div>

            {/* Contact Card */}
            <div className="p-6 rounded-2xl bg-[#263B32] text-white shadow-xl space-y-4">
              <h3 className="editorial-heading text-2xl font-bold text-white">Connect With Us</h3>
              
              <div className="space-y-3 text-xs sm:text-sm">
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center space-x-3 text-[#F4EBDD]/90 hover:text-[#C69B45] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C69B45]" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>

                <a
                  href={BUSINESS_INFO.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-[#F4EBDD]/90 hover:text-[#C69B45] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#B55D3D]" />
                  <span>Instagram: {BUSINESS_INFO.socials.instagram.handle}</span>
                </a>

                <a
                  href={BUSINESS_INFO.socials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-[#F4EBDD]/90 hover:text-[#C69B45] transition-colors"
                >
                  <FacebookIcon className="w-4 h-4 text-[#748A91]" />
                  <span>Facebook: {BUSINESS_INFO.socials.facebook.name}</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#F4EBDD] bg-[#263B32]/10 min-h-[450px]">
              <iframe
                title="City Vintage & Thrift LLC Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2875.836067184288!2d-87.71485!3d43.75489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88035cb6764c67eb%3A0x8bb85667825b7410!2s1131%20N%208th%20St%2C%20Sheboygan%2C%20WI%2053081!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="480"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[480px] rounded-2xl"
              />

              <div className="absolute bottom-6 left-6 bg-[#FAF6EF]/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-[#263B32]/15 hidden sm:flex items-center space-x-3">
                <Compass className="w-6 h-6 text-[#B55D3D]" />
                <div>
                  <span className="text-xs font-bold text-[#272421] block">City Vintage &amp; Thrift LLC</span>
                  <span className="text-[11px] text-[#263B32] block">1131 N 8th St, Sheboygan, WI</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
