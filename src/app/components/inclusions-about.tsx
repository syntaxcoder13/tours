"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Building2,
  UtensilsCrossed,
  Bus,
  Users,
  Map,
  Plane,
  Bed,
  Utensils,
  Compass,
  Smile,
  Trophy,
  Ticket,
  Briefcase,
  ShieldCheck,
  Award,
  Headphones,
  ThumbsUp,
} from "lucide-react"

const inclusions = [
  {
    number: "01",
    title: "Accommodation",
    description: "Comfortable & convenient hotels carefully selected by our expert hotel management team.",
    icon: Building2,
    watermark: Bed,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400"
  },
  {
    number: "02",
    title: "All Meals",
    description: "Eat to your heart's content. Breakfast, Lunch, Dinner – all included!",
    icon: UtensilsCrossed,
    watermark: Utensils,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400"
  },
  {
    number: "03",
    title: "On-tour Transport",
    description: "All rail, sea & road transport included in your itinerary for a hassle-free journey.",
    icon: Bus,
    watermark: Compass,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400"
  },
  {
    number: "04",
    title: "Tour Managers",
    description: "Exclusive team of 350+ tour managers specialising in India & World tours.",
    icon: Users,
    watermark: Smile,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400"
  },
  {
    number: "05",
    title: "Best Value Itinerary",
    description: "Our research team curates the most enriching experiences at the best value.",
    icon: Map,
    watermark: Trophy,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=400"
  },
  {
    number: "06",
    title: "To & Fro Airfare",
    description: "Airfare included from major hubs across India, unless you choose joining-leaving option.",
    icon: Plane,
    watermark: Ticket,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=400"
  }
]

export function InclusionsAndAbout() {
  return (
    <div className="flex flex-col w-full">
      {/* Inclusions Section */}
      <section className="py-16 md:py-20 bg-slate-50 overflow-hidden relative border-t border-slate-100/80">
        <div className="container mx-auto px-4">

          {/* Header Section */}
          <div className="text-center flex flex-col items-center mb-12 space-y-4">
            {/* Suitcase Badge */}
            <div className="flex items-center justify-center gap-4 w-full max-w-xs">
              <div className="h-px bg-amber-200 flex-1" />
              <div className="h-8 w-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                <Briefcase className="h-4 w-4 text-[#FFB800]" />
              </div>
              <div className="h-px bg-amber-200 flex-1" />
            </div>

            <h2 className="text-2xl sm:text-3.5xl md:text-5xl font-helvetica font-black tracking-tight leading-tight text-[#0B1B3D] max-w-4xl relative text-center w-full flex flex-col items-center gap-2 md:gap-3">
              <span>All inclusive tours,</span>
              <span className="relative inline-block text-[#EF4444] whitespace-nowrap">
                Let's Pack Our Bag & Get Ready To Explore!
                {/* Yellow hand-drawn highlight brush underline */}
                <svg className="absolute left-0 -bottom-3 w-full h-3 text-[#FFB800] overflow-visible" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,5 Q50,8 100,5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
                {/* Spark / Accent ticks */}
                <span className="absolute -top-3 -right-4 text-[#FFB800] animate-pulse">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="transform rotate-12">
                    <line x1="12" y1="2" x2="12" y2="6" />
                    <line x1="4.22" y1="4.22" x2="7.05" y2="7.05" />
                    <line x1="19.78" y1="4.22" x2="16.95" y2="7.05" />
                  </svg>
                </span>
              </span>
            </h2>
            <p className="text-slate-500 font-sans text-sm md:text-base max-w-xl">
              Everything you need for a perfect vacation, included in your package.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-2">
            {inclusions.map((item, i) => {
              const IconComponent = item.icon
              const WatermarkComponent = item.watermark
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex flex-col sm:flex-row rounded-[2rem] overflow-hidden bg-white border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-xl hover:border-slate-200/80 transition-all duration-300 relative group min-h-[180px]"
                >
                  {/* Left Side (Image Panel) */}
                  <div className="sm:w-[35%] relative min-h-[140px] sm:min-h-full overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Overlapping Badge Icon */}
                  <div className="absolute left-[35%] top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 hidden sm:flex h-11 w-11 rounded-full bg-white shadow-md items-center justify-center border border-slate-100 shrink-0">
                    <IconComponent className="h-5 w-5 text-red-600" />
                  </div>

                  {/* Right Side (Content Panel) */}
                  <div className="sm:w-[65%] p-6 flex flex-col justify-center relative text-left bg-white grow">
                    {/* Big Transparent Number */}
                    <span className="absolute top-4 right-4 text-3xl font-helvetica font-black text-slate-100 select-none z-0">
                      {item.number}
                    </span>

                    {/* Faint Watermark Illustration */}
                    <WatermarkComponent className="absolute bottom-3 right-3 text-red-600/[0.03] h-14 w-14 pointer-events-none select-none z-0" />

                    {/* Content */}
                    <h3 className="text-base font-helvetica font-black text-[#0B1B3D] mb-1.5 z-10 relative">
                      {item.title}
                    </h3>
                    <p className="text-xs font-sans font-semibold text-slate-500 leading-relaxed z-10 relative max-w-[95%]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Horizontal Features Bar */}
          <div className="max-w-7xl mx-auto mt-16 bg-white border border-slate-100 rounded-2xl md:rounded-full p-6 md:px-8 md:py-5 shadow-[0_10px_30px_rgba(0,0,0,0.01)] flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-4">

            {/* Feature 1 */}
            <div className="flex items-center gap-4 text-left">
              <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-sans font-black text-[#0B1B3D]">100% Hassle-Free</p>
                <p className="text-[10px] md:text-xs font-bold text-slate-400 font-sans leading-none mt-1">Relax, we take care of everything</p>
              </div>
            </div>

            <div className="hidden md:block w-px h-8 bg-slate-100 shrink-0" />

            {/* Feature 2 */}
            <div className="flex items-center gap-4 text-left">
              <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <Award className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-sans font-black text-[#0B1B3D]">No Hidden Costs</p>
                <p className="text-[10px] md:text-xs font-bold text-slate-400 font-sans leading-none mt-1">What you see is what you pay</p>
              </div>
            </div>

            <div className="hidden md:block w-px h-8 bg-slate-100 shrink-0" />

            {/* Feature 3 */}
            <div className="flex items-center gap-4 text-left">
              <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <Headphones className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-sans font-black text-[#0B1B3D]">24/7 Support</p>
                <p className="text-[10px] md:text-xs font-bold text-slate-400 font-sans leading-none mt-1">We're with you, always</p>
              </div>
            </div>

            <div className="hidden md:block w-px h-8 bg-slate-100 shrink-0" />

            {/* Feature 4 */}
            <div className="flex items-center gap-4 text-left">
              <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <ThumbsUp className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-sans font-black text-[#0B1B3D]">Trusted by Thousands</p>
                <p className="text-[10px] md:text-xs font-bold text-slate-400 font-sans leading-none mt-1">Happy travellers across the globe</p>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  )
}
