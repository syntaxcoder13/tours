"use client"

import * as React from "react"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  ArrowRight,
  Star,
  Globe,
  Briefcase,
  Building,
  Heart,
  Compass,
  Landmark,
  Palmtree,
  Sun,
  BedDouble,
  Utensils,
  Plane
} from "lucide-react"

const statData = [
  {
    value: "1000+",
    labelLine1: "International",
    labelLine2: "Packages",
    icon: Globe,
  },
  {
    value: "150+",
    labelLine1: "Domestic",
    labelLine2: "Packages",
    icon: Briefcase,
  },
  {
    value: "1000+",
    labelLine1: "Trusted",
    labelLine2: "Hotels",
    icon: Building,
  }
]

const packages = [
  {
    title: "Andaman Escape",
    category: "Adventure",
    categoryIcon: Compass,
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=compress&cs=tinysrgb&w=600&fit=crop",
    days: "5 Days",
    nights: "3N Stay",
    meals: "Breakfast",
    desc: "Crystal clear waters, exotic marine life and pristine beaches.",
    price: "49,999",
    active: true,
  },
  {
    title: "Bali Split Stay",
    category: "Cultural",
    categoryIcon: Landmark,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=compress&cs=tinysrgb&w=600&fit=crop",
    days: "6 Days",
    nights: "4N Stay",
    meals: "Breakfast",
    desc: "Experience the best of Bali's culture, nature and luxury.",
    price: "35,136",
    active: false,
  },
  {
    title: "Classic Thailand",
    category: "Beach",
    categoryIcon: Palmtree,
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=compress&cs=tinysrgb&w=600&fit=crop",
    days: "5 Days",
    nights: "3N Stay",
    meals: "Breakfast",
    desc: "Sunny beaches, vibrant nightlife and unforgettable adventures.",
    price: "39,439",
    active: false,
  },
  {
    title: "Maldives Luxury Overwater",
    category: "Beach",
    categoryIcon: Palmtree,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=compress&cs=tinysrgb&w=600&fit=crop",
    days: "5 Days",
    nights: "4N Stay",
    meals: "All Inclusive",
    desc: "Stay in ultra-luxury overwater villas with private ocean access.",
    price: "89,000",
    active: false,
  },
  {
    title: "European Capitals Escape",
    category: "Cultural",
    categoryIcon: Landmark,
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=compress&cs=tinysrgb&w=600&fit=crop",
    days: "7 Days",
    nights: "6N Stay",
    meals: "Breakfast",
    desc: "Explore historic cities, landmark architecture, and rich history.",
    price: "1,25,000",
    active: false,
  }
]

export function RecommendedPackages() {
  const autoplayPlugin = React.useMemo(
    () => Autoplay({ delay: 4500, stopOnInteraction: false }),
    []
  )

  return (
    <section className="py-16 md:py-24 bg-white border-y border-slate-100 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column (Stats & Info) */}
          <div className="lg:col-span-4 space-y-6 flex flex-col items-center lg:items-start text-center lg:text-left relative">

            {/* Handpicked Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FFF9EA] border border-amber-100 px-3.5 py-1 rounded-full shadow-2xs">
              <div className="bg-amber-500 text-white rounded-full p-0.5 flex items-center justify-center">
                <Star className="h-3 w-3 fill-current" />
              </div>
              <span className="text-[11px] font-sans font-bold text-amber-800 uppercase tracking-wider">Handpicked For You</span>
            </div>

            {/* Title / Description */}
            <div className="space-y-3">
              <h2 className="text-3xl md:text-[2.75rem] font-helvetica font-bold text-[#0B1B3D] leading-[1.12] tracking-tight">
                Recommended <br /> Packages
              </h2>
              <p className="text-slate-500 font-sans text-sm md:text-[15px] max-w-xs leading-relaxed">
                Curated experiences, top destinations and unforgettable journeys.
              </p>
              <div className="w-9 h-[2.5px] bg-[#FFB800] rounded-full mx-auto lg:mx-0" />
            </div>

            {/* Stat Cards list */}
            <div className="w-full max-w-[280px] space-y-3.5">
              {statData.map((stat, i) => {
                const StatIcon = stat.icon
                return (
                  <div key={i} className="flex items-center gap-4 bg-white border border-slate-100 rounded-2xl p-3 shadow-2xs w-full">
                    <div className="bg-[#FFF9EA] text-[#E5A500] rounded-full p-2.5 flex items-center justify-center shrink-0">
                      <StatIcon className="h-5 w-5" />
                    </div>
                    <div className="text-2xl font-sans font-extrabold text-[#E5A500] leading-none tracking-tight">
                      {stat.value}
                    </div>
                    <div className="w-[1px] h-6 bg-slate-200 shrink-0" />
                    <div className="text-[9px] font-sans font-bold text-[#0B1B3D] uppercase tracking-widest leading-tight text-left">
                      <div>{stat.labelLine1}</div>
                      <div>{stat.labelLine2}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Explore Button */}
            <button className="flex items-center gap-2 border border-[#FFB800] text-[#E5A500] hover:bg-[#FFB800] hover:text-black hover:border-transparent transition-all duration-300 font-sans font-bold px-6 py-3 rounded-xl text-xs btn-splash-light">
              <span>Explore All Packages</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {/* Decorative Dotted Path & Paper Airplane */}
            <div className="absolute left-[240px] bottom-[20px] hidden xl:block pointer-events-none z-10">
              <svg width="220" height="90" viewBox="0 0 220 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="overflow-visible">
                <path
                  d="M 10,75 C 60,85 130,70 170,30"
                  stroke="#cbd5e1"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  fill="none"
                  className="opacity-60"
                />
                <g transform="translate(170, 30) rotate(22)">
                  <Plane className="h-4.5 w-4.5 text-[#FFB800] fill-[#FFB800]" />
                </g>
              </svg>
            </div>

          </div>

          {/* Right Column (Carousel List) */}
          <div className="lg:col-span-8 relative group w-full">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[autoplayPlugin]}
              className="w-full"
            >
              <CarouselContent className="-ml-4 md:-ml-6">
                {packages.map((pkg, index) => {
                  const CategoryIcon = pkg.categoryIcon
                  return (
                    <CarouselItem key={index} className="pl-4 md:pl-6 basis-[85%] sm:basis-1/2 lg:basis-[48%]">
                      <div className="group/card cursor-pointer bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 hover:border-[#FFB800]/40 hover:shadow-lg transition-all duration-300 flex flex-col h-full">

                        {/* Image Frame */}
                        <div className="relative w-full aspect-[4/3] overflow-hidden">
                          <Image
                            src={pkg.image}
                            alt={pkg.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                          />

                          {/* Floating Category Tag */}
                          <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-xs text-white font-sans text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10">
                            <CategoryIcon className="h-3.5 w-3.5" />
                            <span>{pkg.category}</span>
                          </div>

                          {/* Floating Favorite Heart */}
                          <button className="absolute top-4 right-4 bg-white/20 hover:bg-white/45 backdrop-blur-xs text-white rounded-full p-2 border border-white/10 transition-colors z-20">
                            <Heart className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Detail Block */}
                        <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                          <div className="space-y-3">
                            <h3 className="text-xl md:text-2xl font-helvetica font-bold text-[#0B1B3D] tracking-tight leading-tight">
                              {pkg.title}
                            </h3>

                            {/* Itinerary Meta Details */}
                            <div className="flex items-center gap-3 text-slate-500 font-sans text-xs font-semibold py-1">
                              <span className="flex items-center gap-1">
                                <Sun className="h-3.5 w-3.5 text-slate-400" />
                                <span>{pkg.days}</span>
                              </span>
                              <span className="text-slate-200">|</span>
                              <span className="flex items-center gap-1">
                                <BedDouble className="h-3.5 w-3.5 text-slate-400" />
                                <span>{pkg.nights}</span>
                              </span>
                              <span className="text-slate-200">|</span>
                              <span className="flex items-center gap-1">
                                <Utensils className="h-3.5 w-3.5 text-slate-400" />
                                <span>{pkg.meals}</span>
                              </span>
                            </div>

                            {/* Description text */}
                            <p className="text-slate-500 font-sans text-xs leading-relaxed">
                              {pkg.desc}
                            </p>
                          </div>

                          {/* Starting Price & Action Button */}
                          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                            <div>
                              <span className="text-[9px] text-slate-400 block font-sans font-semibold uppercase tracking-wider leading-none mb-1">Starting from</span>
                              <div className="flex items-baseline gap-0.5">
                                <span className="text-lg md:text-xl font-sans font-bold text-[#0B1B3D]">₹{pkg.price}</span>
                                <span className="text-[10px] text-slate-400 font-sans font-medium">/person</span>
                              </div>
                            </div>

                            <button className="flex items-center gap-1.5 border border-[#FFB800] text-[#E5A500] font-sans font-bold text-xs px-4 py-2.5 rounded-full hover:bg-[#FFB800] hover:text-black hover:border-transparent transition-all duration-300 btn-splash-light">
                              <span>View Details</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                      </div>
                    </CarouselItem>
                  )
                })}
              </CarouselContent>

              {/* Custom Positioned Navigation - Unified and centered */}
              <div className="hidden md:block">
                <CarouselPrevious className="absolute -left-6 top-1/2 -translate-y-1/2 h-11 w-11 bg-white text-slate-700 border border-slate-150 shadow-md hover:bg-slate-50 hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 duration-300 z-30" />
                <CarouselNext className="absolute -right-6 top-1/2 -translate-y-1/2 h-11 w-11 bg-white text-slate-700 border border-slate-150 shadow-md hover:bg-slate-50 hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 duration-300 z-30" />
              </div>

              {/* Mobile Controls */}
              <div className="flex justify-center gap-3 mt-8 md:hidden">
                <CarouselPrevious className="static h-10 w-10 bg-white text-slate-700 border border-slate-150 shadow-md" />
                <CarouselNext className="static h-10 w-10 bg-white text-slate-700 border border-slate-150 shadow-md" />
              </div>
            </Carousel>
          </div>

        </div>
      </div>
    </section>
  )
}
