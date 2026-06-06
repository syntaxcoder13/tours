"use client"

import * as React from "react"
import { MapPin, Calendar, User, Plus, Minus, ChevronRight, ChevronLeft } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const slides = [
  {
    image: "/traveler_sunset_hero.png",
    badge: "EXPLORE THE EXTRAORDINARY",
    titlePart1: "Explore The World,",
    titlePart2: "One Journey At A Time",
    subtitle: "Handpicked destinations. Curated experiences. Unforgettable memories."
  },
  {
    image: "/login_hero.jpg",
    badge: "DISCOVER ALPINE SERENITY",
    titlePart1: "Find Peace In",
    titlePart2: "The Heart Of The Mountains",
    subtitle: "Breathtaking landscapes. Restful lakeside cabins. Nature in its purest form."
  },
  {
    image: "/desert_hero.png",
    badge: "WANDER THE GOLDEN DUNES",
    titlePart1: "Chasing Sunsets",
    titlePart2: "Across Endless Sands",
    subtitle: "Exotic camel treks. Majestic desert safaris. Spend a night under a canopy of stars."
  },
  {
    image: "/maldives_hero.png",
    badge: "INDULGE IN PARADISE",
    titlePart1: "Unwind Over",
    titlePart2: "Crystal Clear Turquoise Waters",
    subtitle: "Luxury overwater villas. Private tropical escapes. Ultimate coastal relaxation."
  }
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = React.useState(0)
  const [destination, setDestination] = React.useState("")
  const [selectedMonth, setSelectedMonth] = React.useState<string | null>(null)
  const [adults, setAdults] = React.useState(2)
  const [childrenCount, setChildrenCount] = React.useState(0)

  const monthsList = [
    "May 2026", "Jun 2026", "Jul 2026", "Aug 2026",
    "Sep 2026", "Oct 2026", "Nov 2026", "Dec 2026"
  ]

  // Autoplay Slider logic
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [currentSlide])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleStartPlanning = () => {
    console.log("Planning trip details:", {
      destination,
      selectedMonth: selectedMonth || "Flexible",
      travelers: `${adults} Adults, ${childrenCount} Children`
    })
    alert(`Trip Planning started! \nDestination: ${destination || "Anywhere"}\nWhen: ${selectedMonth || "Flexible"}\nTravelers: ${adults} Adults, ${childrenCount} Children`)
  }

  return (
    <section className="relative w-full min-h-[640px] sm:min-h-[720px] md:min-h-[760px] lg:min-h-[820px] flex items-center overflow-hidden bg-[#020817] pt-16 group">
      
      {/* Autoscrolling Background Slides */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={slides[currentSlide].image}
              alt={slides[currentSlide].badge}
              fill
              className="object-cover object-right md:object-center"
              priority
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Gradients to blend text on the left and soften the bottom */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-transparent to-black/30 z-10" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 w-full mt-12 md:mt-0">
        <div className="max-w-4xl space-y-6 md:space-y-8">
          
          {/* Animated Hero Text Content (Badge, Heading, Subtitle) */}
          <div className="space-y-4 min-h-[200px] sm:min-h-[220px] md:min-h-[240px] flex flex-col justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-4"
              >
                {/* Exploration Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-[11px] font-black uppercase tracking-widest text-white">
                  <span className="text-[#FFB800] text-sm">★</span> {slides[currentSlide].badge}
                </div>

                {/* Heading */}
                <h1 className="text-4xl md:text-6xl lg:text-7.5xl font-helvetica font-bold text-white leading-[1.12] drop-shadow-lg tracking-tight">
                  {slides[currentSlide].titlePart1} <br />
                  <span className="text-[#FFB800]">{slides[currentSlide].titlePart2}</span>
                </h1>

                {/* Subtitle */}
                <p className="text-slate-300 text-base md:text-lg lg:text-xl font-sans font-normal leading-relaxed max-w-full sm:max-w-xl opacity-90">
                  {slides[currentSlide].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot Indicators */}
          <div className="flex gap-2.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                  currentSlide === idx ? "w-9 bg-[#FFB800]" : "w-2.5 bg-white/30 hover:bg-white/50"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Glassmorphic Search Panel */}
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 md:p-5 shadow-2xl flex flex-col md:flex-row items-center gap-4 md:gap-6 w-full text-white">
            
            {/* Where to */}
            <div className="flex-1 flex items-center gap-3.5 w-full">
              <MapPin className="h-5 w-5 text-white shrink-0 opacity-80" />
              <div className="flex flex-col flex-1">
                <span className="text-xs text-slate-300 font-bold uppercase tracking-wider">Where to?</span>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Search destinations"
                  className="bg-transparent border-none outline-none text-white placeholder:text-slate-400 font-semibold text-[15px] focus:ring-0 p-0 h-6 w-full mt-0.5"
                />
              </div>
            </div>

            <div className="hidden md:block w-px h-10 bg-white/20 shrink-0" />

            {/* When */}
            <Popover>
              <PopoverTrigger asChild>
                <div className="flex-1 flex items-center gap-3.5 w-full cursor-pointer group/when select-none">
                  <Calendar className="h-5 w-5 text-white shrink-0 opacity-80 group-hover/when:opacity-100 transition-opacity" />
                  <div className="flex flex-col flex-1">
                    <span className="text-xs text-slate-300 font-bold uppercase tracking-wider">When?</span>
                    <span className={cn(
                      "text-[15px] font-semibold mt-0.5 transition-colors",
                      selectedMonth ? "text-white" : "text-slate-400"
                    )}>
                      {selectedMonth || "Select dates"}
                    </span>
                  </div>
                  <Calendar className="h-4 w-4 text-white opacity-50 shrink-0 group-hover/when:opacity-80 transition-opacity" />
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4 rounded-2xl border border-white/10 bg-[#0c1e35] text-white shadow-2xl backdrop-blur-xl" align="start" sideOffset={10}>
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#FFB800] pb-1.5 border-b border-white/10">Select Month of Travel</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {monthsList.map((month) => (
                      <button
                        key={month}
                        className={cn(
                          "py-2 px-3 text-xs font-semibold rounded-lg border border-transparent transition-all",
                          selectedMonth === month
                            ? "bg-[#FFB800] text-black shadow-lg"
                            : "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
                        )}
                        onClick={() => setSelectedMonth(month)}
                      >
                        {month}
                      </button>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <div className="hidden md:block w-px h-10 bg-white/20 shrink-0" />

            {/* Travelers */}
            <Popover>
              <PopoverTrigger asChild>
                <div className="flex-1 flex items-center gap-3.5 w-full cursor-pointer group/travelers select-none">
                  <User className="h-5 w-5 text-white shrink-0 opacity-80 group-hover/travelers:opacity-100 transition-opacity" />
                  <div className="flex flex-col flex-1">
                    <span className="text-xs text-slate-300 font-bold uppercase tracking-wider">Travelers</span>
                    <span className="text-[15px] font-semibold text-white mt-0.5">
                      {adults + childrenCount} Traveler{adults + childrenCount > 1 ? "s" : ""}
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-white opacity-50 shrink-0 rotate-90" />
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-4 rounded-2xl border border-white/10 bg-[#0c1e35] text-white shadow-2xl backdrop-blur-xl" align="start" sideOffset={10}>
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#FFB800] pb-1.5 border-b border-white/10">Configure Travelers</h4>
                  
                  {/* Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold">Adults</p>
                      <p className="text-[10px] text-slate-400">Age 13 or above</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{adults}</span>
                      <button 
                        onClick={() => setAdults(adults + 1)}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold">Children</p>
                      <p className="text-[10px] text-slate-400">Age 2 - 12</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{childrenCount}</span>
                      <button 
                        onClick={() => setChildrenCount(childrenCount + 1)}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Start Planning Button */}
            <button
              onClick={handleStartPlanning}
              className="w-full md:w-auto bg-[#FFB800] hover:bg-[#E5A500] text-black font-semibold px-7 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shrink-0 text-sm tracking-wide shadow-md active:scale-95 btn-splash-light"
            >
              <span>Start Planning</span>
              <span className="text-base font-bold">→</span>
            </button>
          </div>

        </div>
      </div>

      {/* Floating Manual Slide Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full border border-white/25 bg-black/30 hover:bg-[#FFB800] text-white hover:text-black flex items-center justify-center transition-all cursor-pointer opacity-100 md:opacity-0 md:group-hover:opacity-100 hover:scale-105"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full border border-white/25 bg-black/30 hover:bg-[#FFB800] text-white hover:text-black flex items-center justify-center transition-all cursor-pointer opacity-100 md:opacity-0 md:group-hover:opacity-100 hover:scale-105"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      
    </section>
  )
}
