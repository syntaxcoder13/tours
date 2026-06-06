"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Award,
  Lock,
} from "lucide-react"

export function Footer() {


  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: "easeOut" }
  }

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.08
      }
    },
    viewport: { once: true, margin: "-100px" }
  }

  return (
    <footer className="w-full bg-[#071122] text-slate-200 relative overflow-hidden pt-16 pb-12 border-t border-white/5 font-sans">
      {/* Decorative Radial Glowing Backgrounds */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFB800]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Columns */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12"
        >
          {/* Brand Info & Contact Column */}
          <motion.div variants={fadeInUp} className="space-y-6">
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[#FFB800] transition-transform group-hover:scale-105"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="1.5" />
                    <line x1="10" y1="3" x2="10" y2="21" />
                    <line x1="10" y1="13" x2="21" y2="13" />
                    <line x1="6.5" y1="15" x2="6.5" y2="18" strokeWidth="1.5" />
                    <line x1="5" y1="16.5" x2="8" y2="16.5" strokeWidth="1.5" />
                  </svg>
                </div>
                <span className="text-2xl font-serif text-white tracking-wide font-medium">Tours</span>
              </Link>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300 font-sans font-medium">
                Crafting bespoke luxury journeys, premium escapes, and outstanding corporate retreats. Worry less, experience more.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-3.5 text-xs sm:text-[13px] text-slate-300 font-medium">
              <a href="tel:+918054865240" className="flex items-center gap-3 hover:text-white transition-colors duration-200 group">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 group-hover:border-[#FFB800]/30 group-hover:bg-[#FFB800]/10 text-[#FFB800] transition-all">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <span>+91 805 486 5240</span>
              </a>
              <a href="mailto:bookings@Tours.com" className="flex items-center gap-3 hover:text-white transition-colors duration-200 group">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 group-hover:border-[#FFB800]/30 group-hover:bg-[#FFB800]/10 text-[#FFB800] transition-all">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <span>bookings@Tours.com</span>
              </a>
              <div className="flex items-start gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#FFB800] shrink-0">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <span className="leading-relaxed">Unit 302, Corporate Plaza, Andheri East, Mumbai, India - 400069</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#FFB800]">
                  <Clock className="h-3.5 w-3.5" />
                </div>
                <span>Mon - Sat | 9:30 AM - 7:00 PM</span>
              </div>
            </div>

            {/* WhatsApp live status */}
            <div>
              <a
                href="https://wa.me/918054865240"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/20 text-emerald-400 transition-all text-xs font-semibold"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>WhatsApp Live Travel Desk</span>
              </a>
            </div>
          </motion.div>

          {/* Top Destinations Column */}
          <motion.div variants={fadeInUp} className="space-y-4 lg:pl-4">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#FFB800]">Top Destinations</h4>
            <ul className="space-y-2.5">
              {[
                { name: "Switzerland Alps", link: "#" },
                { name: "Bali & Nusa Penida", link: "#" },
                { name: "Thailand Getaways", link: "#" },
                { name: "Dubai & Abu Dhabi", link: "#" },
                { name: "Kerala Backwaters", link: "#" },
                { name: "Maldives Overwater", link: "#" },
                { name: "Singapore Explorer", link: "#" },
                { name: "European Highlights", link: "#" }
              ].map((item, i) => (
                <li key={i}>
                  <Link href={item.link} className="group inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-slate-300 hover:text-white transition-colors duration-200">
                    <ChevronRight className="h-3.5 w-3.5 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Specialty Packages Column */}
          <motion.div variants={fadeInUp} className="space-y-4 lg:pl-2">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#FFB800]">Specialty Packages</h4>
            <ul className="space-y-2.5">
              {[
                { name: "Romance & Honeymoon", link: "#" },
                { name: "MICE & Corporate Retreats", link: "#" },
                { name: "Destination Weddings", link: "#" },
                { name: "Adventure & Safaris", link: "#" },
                { name: "Heritage & Pilgrimage", link: "#" },
                { name: "International Cruises", link: "#" },
                { name: "Educational Travel", link: "#" },
                { name: "Visa & Flight Assistance", link: "#" }
              ].map((item, i) => (
                <li key={i}>
                  <Link href={item.link} className="group inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-slate-300 hover:text-white transition-colors duration-200">
                    <ChevronRight className="h-3.5 w-3.5 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links & Resources Column */}
          <motion.div variants={fadeInUp} className="space-y-4 lg:pl-2">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#FFB800]">Useful Resources</h4>
            <ul className="space-y-2.5">
              {[
                { name: "About Us", link: "#about" },
                { name: "Customer Testimonials", link: "#" },
                { name: "Detailed Travel Blog", link: "#" },
                { name: "Frequently Asked Questions", link: "#" },
                { name: "Careers at Tours", link: "#" },
                { name: "Partner With Us", link: "#" },
                { name: "Terms & Conditions", link: "#" },
                { name: "Refund & Cancellation", link: "#" }
              ].map((item, i) => (
                <li key={i}>
                  <Link href={item.link} className="group inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-slate-300 hover:text-white transition-colors duration-200">
                    <ChevronRight className="h-3.5 w-3.5 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider with subtle gradient */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8" />

        {/* Trust Badges & Payments Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 text-slate-400 text-xs font-medium">
          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-2 border border-white/5 bg-white/[0.02] px-3.5 py-1.5 rounded-full">
              <ShieldCheck className="h-4 w-4 text-[#FFB800]" />
              <span>Ministry of Tourism Registered</span>
            </div>
            <div className="flex items-center gap-2 border border-white/5 bg-white/[0.02] px-3.5 py-1.5 rounded-full">
              <Lock className="h-4 w-4 text-[#FFB800]" />
              <span>100% Safe Payments</span>
            </div>
            <div className="flex items-center gap-2 border border-white/5 bg-white/[0.02] px-3.5 py-1.5 rounded-full">
              <Award className="h-4 w-4 text-[#FFB800]" />
              <span>ISO 9001:2015 Certified</span>
            </div>
          </div>

          {/* Mini-SVGs for Payment Partners */}
          <div className="flex items-center gap-3.5 opacity-60 hover:opacity-100 transition-opacity duration-300">
            {/* Visa */}
            <svg className="h-5 w-auto text-white" viewBox="0 0 36 12" fill="currentColor">
              <path d="M13.6 11.6l1.8-11.2h2.9l-1.8 11.2zM21.9 0.6c-0.8-0.3-2.1-0.6-3.7-0.6-3.6 0-6.1 1.9-6.1 4.6 0 2 1.8 3.1 3.2 3.8 1.4 0.7 1.9 1.1 1.9 1.8 0 0.9-1.1 1.4-2.2 1.4-1.4 0-2.3-0.2-3.4-0.7l-0.5-0.2-0.5 3.3c0.9 0.4 2.6 0.8 4.3 0.8 3.8 0 6.3-1.9 6.3-4.8 0-1.6-1-2.8-3.1-3.8-1.3-0.7-2.1-1.1-2.1-1.8 0-0.6 0.7-1.3 2.1-1.3 1.2 0 2.1 0.2 2.8 0.5l0.3 0.1zM34.8 0.4h-2.7c-0.8 0-1.5 0.5-1.8 1.2l-5.1 10h3.5l0.7-1.9h4.3l0.4 1.9h3.1zM30.4 7.2l1.8-4.9 1 4.9zM7.5 0.4L4.1 8 3.7 6.1C3 3.8 1.2 1.4 0.2 0.8L0 0.4h3.6c0.8 0 1.5 0.5 1.7 1.2L7 7.7 8.3 0.4h3.6l-2.4 11.2H6z" />
            </svg>
            {/* Mastercard */}
            <svg className="h-6 w-auto text-white" viewBox="0 0 30 18" fill="currentColor">
              <circle cx="9" cy="9" r="9" fillOpacity="0.8" />
              <circle cx="21" cy="9" r="9" fillOpacity="0.8" />
            </svg>
            {/* Amex */}
            <span className="text-[10px] font-black tracking-tighter border border-white/40 px-1 py-0.5 rounded text-white bg-white/5 uppercase select-none">Amex</span>
            {/* UPI */}
            <span className="text-[10px] font-black tracking-tighter border border-white/40 px-1 py-0.5 rounded text-white bg-white/5 uppercase select-none">UPI</span>
          </div>
        </div>

        {/* Bottom copyright & socials */}
        <div className="mt-6 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[11px] text-slate-400 text-center md:text-left space-y-1 font-sans">
            <p>© 2026 Tours. All Rights Reserved. Crafted for passionate travellers.</p>
            <p className="text-[10px] text-slate-500">Subject to Mumbai jurisdiction. Regd Office: Corporate Plaza, Andheri East, Mumbai.</p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {[
              {
                label: "Facebook",
                href: "#",
                svg: (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                )
              },
              {
                label: "Instagram",
                href: "#",
                svg: (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                )
              },
              {
                label: "Twitter",
                href: "#",
                svg: (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                )
              },
              {
                label: "LinkedIn",
                href: "#",
                svg: (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                )
              },
              {
                label: "YouTube",
                href: "#",
                svg: (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19c1.71.46 8.59.46 8.59.46s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                  </svg>
                )
              }
            ].map(({ svg, href, label }, idx) => (
              <a
                key={idx}
                href={href}
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition-all duration-300 hover:border-[#FFB800] hover:bg-[#FFB800]/10 hover:text-[#FFB800] hover:scale-105"
              >
                {svg}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
