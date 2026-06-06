"use client"

import * as React from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Star, 
  Clock, 
  Calendar, 
  MapPin, 
  ChevronLeft, 
  ChevronRight,
  ArrowRight,
  Plane,
  Hotel,
  Utensils,
  Compass,
  Briefcase,
  Landmark,
  Sun,
  Mountain,
  Train,
  Snowflake,
  Home,
  Coffee,
  Ship
} from "lucide-react"

const featuredTours = [
  {
    id: 1,
    title: "European",
    titleCursive: "Splendors",
    destinations: "Paris • Lucerne • Venice • Rome",
    badges: ["12L+ Happy Travellers", "Best Seller 2024"],
    image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=compress&cs=tinysrgb&w=1200&fit=crop",
    desc: "Journey through Europe's most iconic cities, featuring historic monuments, scenic beauty & rich culture.",
    features: [
      { label: "Global Flights", icon: Plane },
      { label: "4-Star Hotels", icon: Hotel },
      { label: "All Meals", icon: Utensils },
      { label: "City Tours", icon: Compass },
      { label: "Visa Assistance", icon: Briefcase }
    ],
    price: "2,49,999",
    priceSub: "/adult on twin sharing",
    days: "12 Days",
    dates: "22 Jun, 05 Jul, 18 Aug",
    cursiveQuote: "Romantic European nights!",
    overlayBadge: "Europe",
    overlayTagline: "A grand historic tour",
    overlayIcon: Landmark
  },
  {
    id: 2,
    title: "Exotic Bali",
    titleCursive: "Retreat",
    destinations: "Ubud • Seminyak • Nusa Penida",
    badges: ["8L+ Happy Travellers", "Buy 1 Get 1 Free"],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=compress&cs=tinysrgb&w=1200&fit=crop",
    desc: "Experience the best of Bali's tropical culture, ancient temples, lush rice fields and luxury resorts.",
    features: [
      { label: "Resort Stay", icon: Home },
      { label: "Private Villa", icon: Hotel },
      { label: "Daily Breakfast", icon: Utensils },
      { label: "Island Hopping", icon: Ship },
      { label: "Airport Transfers", icon: Plane }
    ],
    price: "1,19,000",
    priceSub: "/adult on twin sharing",
    days: "7 Days",
    dates: "Weekly Departures",
    cursiveQuote: "Tropical paradise awaits!",
    overlayBadge: "Bali",
    overlayTagline: "The Island of Gods",
    overlayIcon: Sun
  },
  {
    id: 3,
    title: "Swiss Alps",
    titleCursive: "Adventure",
    destinations: "Zurich • Interlaken • Lucerne",
    badges: ["5L+ Happy Travellers", "Limited Time Offer"],
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=compress&cs=tinysrgb&w=1200&fit=crop",
    desc: "Experience the magic of Switzerland with scenic trains, alpine views & unforgettable moments.",
    features: [
      { label: "Mountain Train", icon: Train },
      { label: "Skiing Lessons", icon: Snowflake },
      { label: "Luxury Chalet", icon: Home },
      { label: "Cheese Tasting", icon: Coffee },
      { label: "Lake Cruise", icon: Ship }
    ],
    price: "1,85,500",
    priceSub: "/adult on twin sharing",
    days: "8 Days",
    dates: "10 Jul, 15 Aug",
    cursiveQuote: "Breathtaking views await you!",
    overlayBadge: "Switzerland",
    overlayTagline: "The journey is the destination",
    overlayIcon: Mountain
  }
]

export function FeaturedTours() {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [direction, setDirection] = React.useState(0)

  const tour = featuredTours[currentIndex]

  React.useEffect(() => {
    const timer = setInterval(() => {
      handleNext()
    }, 8000)
    return () => clearInterval(timer)
  }, [currentIndex])

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % featuredTours.length)
  }

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + featuredTours.length) % featuredTours.length)
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  }

  const OverlayIcon = tour.overlayIcon

  return (
    <section className="py-16 bg-slate-50 overflow-hidden relative">
      <div className="container mx-auto px-4">

        <div className="relative max-w-7xl mx-auto w-full">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="w-full"
            >
              <div className="group/card cursor-pointer bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row relative min-h-[640px] md:min-h-[620px] md:h-[600px] w-full">
                
                {/* Left Info Panel */}
                <div className="p-6 md:p-8 lg:p-12 pr-0 md:pr-20 w-full md:w-[58%] flex flex-col justify-between h-full bg-white relative z-20">
                  <div>
                    {/* Badges row */}
                    <div className="flex items-center gap-2.5 mb-6">
                      <span className="bg-[#FFF9EA] text-amber-800 font-sans text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        {tour.badges[0]}
                      </span>
                      <span className="bg-[#FEF2F2] text-red-600 font-sans text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                        {tour.badges[1]}
                      </span>
                    </div>

                    {/* Destinations breadcrumb */}
                    <div className="flex items-center gap-2 font-sans text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                      <MapPin className="h-3.5 w-3.5 text-red-500" />
                      <span>{tour.destinations}</span>
                    </div>

                    {/* Title block with overlapping cursive script */}
                    <div className="relative mb-12 text-left">
                      <h3 className="text-4xl lg:text-[3.5rem] font-helvetica font-black text-[#0B1B3D] tracking-tight leading-none">
                        {tour.title}
                      </h3>
                      <span className="hidden lg:block font-brittany text-[#FFB800] text-5xl lg:text-[4.25rem] absolute bottom-[-32px] left-[130px] lg:left-[180px] rotate-[-5deg] block leading-none font-medium select-none z-10">
                        {tour.titleCursive}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-slate-500 font-sans text-sm leading-relaxed max-w-xl mt-6 mb-8 text-left">
                      {tour.desc}
                    </p>

                    {/* Features list (Pills) */}
                    <div className="flex flex-wrap gap-3 mb-6 max-w-xl">
                      {tour.features.map((feat, idx) => {
                        const FeatIcon = feat.icon
                        return (
                          <div key={idx} className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-full py-2 px-4">
                            <div className="bg-[#0B1B3D] text-white rounded-full p-1 flex items-center justify-center shrink-0">
                              <FeatIcon className="h-3.5 w-3.5" />
                            </div>
                            <span className="text-xs font-sans font-bold text-[#0B1B3D]">{feat.label}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Bottom Dark Details Capsule */}
                  <div className="bg-[#0B1B3D] rounded-[2.25rem] p-6 flex flex-col gap-4 sm:flex-row sm:items-center justify-between text-white mt-auto">
                    {/* Price details */}
                    <div className="shrink-0 text-left">
                      <span className="text-[9px] text-slate-400 font-sans block font-semibold uppercase tracking-wider">Starts From</span>
                      <div className="text-3xl font-sans font-black text-white leading-none mt-1">₹{tour.price}</div>
                      <span className="text-[9px] text-slate-400 font-sans block mt-1 leading-none">{tour.priceSub}</span>
                    </div>

                    <div className="w-px h-10 bg-white/15 shrink-0" />

                    {/* Itinerary details */}
                    <div className="space-y-1.5 text-left shrink-0">
                      <div className="flex items-center gap-2 font-sans text-xs text-slate-200 font-semibold">
                        <Clock className="h-4 w-4 text-[#FFB800]" />
                        <span>{tour.days}</span>
                      </div>
                      <div className="flex items-center gap-2 font-sans text-xs text-slate-200 font-semibold">
                        <Calendar className="h-4 w-4 text-[#FFB800]" />
                        <span>{tour.dates}</span>
                      </div>
                    </div>

                    <div className="w-px h-10 bg-white/15 shrink-0" />

                    {/* Action Button */}
                    <button className="bg-transparent text-[#FFB800] border-2 border-[#FFB800] hover:bg-[#FFB800] hover:text-black hover:border-transparent font-sans font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-full flex items-center gap-2 transition-all duration-300 shrink-0">
                      <span>View Details</span>
                      <div className="bg-[#0B1B3D] text-white rounded-full p-1 flex items-center justify-center">
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </button>
                  </div>

                </div>

                {/* Wave Mask Separator */}
                <div className="absolute top-0 bottom-0 left-[58%] right-0 z-10 pointer-events-none hidden md:block">
                  <svg className="h-full w-[120px] absolute left-[-60px] top-0 overflow-visible" viewBox="0 0 100 1000" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path 
                      d="M 100,0 C 60,150 40,350 70,500 C 100,650 80,850 40,1000 L 0,1000 L 0,0 Z" 
                      fill="#ffffff" 
                    />
                    <path 
                      d="M 100,0 C 60,150 40,350 70,500 C 100,650 80,850 40,1000" 
                      stroke="#FFB800" 
                      strokeWidth="6" 
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Right Image Frame */}
                <div className="relative w-full h-[320px] md:h-full md:w-[42%] overflow-hidden bg-slate-900">
                  <Image
                    src={tour.image}
                    alt={`${tour.title} ${tour.titleCursive}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    priority
                  />
                  
                  {/* Image Gradient Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent z-10" />

                  {/* Cursive text quote and hand-drawn arrow */}
                  {tour.cursiveQuote && (
                    <div className="absolute top-8 right-8 text-right hidden lg:block pointer-events-none select-none z-20">
                      <span className="font-brittany text-white text-xl rotate-[-4deg] block leading-tight font-medium">
                        {tour.cursiveQuote}
                      </span>
                      <svg width="30" height="22" viewBox="0 0 30 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute right-[140px] top-[14px] overflow-visible opacity-85">
                        <path d="M25,3 Q10,3 7,15 M7,15 L12,13 M7,15 L5,9" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                  )}

                  {/* Destination overlay badge (bottom right) */}
                  <div className="absolute bottom-8 right-8 bg-black/55 backdrop-blur-xs border border-white/10 rounded-2xl py-2.5 px-4 flex items-center gap-3 z-20 shadow-lg">
                    <div className="bg-[#FFB800] text-black rounded-lg p-2 flex items-center justify-center shrink-0">
                      <OverlayIcon className="h-4.5 w-4.5" />
                    </div>
                    <div className="text-left font-sans">
                      <div className="text-white font-helvetica text-[13px] font-semibold leading-none">{tour.overlayBadge}</div>
                      <div className="text-slate-300 text-[10px] mt-1.5 font-medium leading-none">{tour.overlayTagline}</div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute inset-y-0 -left-6 lg:-left-12 flex items-center z-30">
            <button 
              onClick={handlePrev}
              className="h-12 w-12 rounded-full bg-white shadow-xl border border-slate-100 flex items-center justify-center hover:bg-[#FFB800] hover:text-black hover:border-transparent transition-all"
              aria-label="Previous Featured Tour"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          </div>
          <div className="absolute inset-y-0 -right-6 lg:-right-12 flex items-center z-30">
            <button 
              onClick={handleNext}
              className="h-12 w-12 rounded-full bg-white shadow-xl border border-slate-100 flex items-center justify-center hover:bg-[#FFB800] hover:text-black hover:border-transparent transition-all"
              aria-label="Next Featured Tour"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {featuredTours.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1)
                  setCurrentIndex(idx)
                }}
                className={`h-2 transition-all rounded-full ${
                  idx === currentIndex ? "w-8 bg-[#FFB800]" : "w-2 bg-slate-200"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
