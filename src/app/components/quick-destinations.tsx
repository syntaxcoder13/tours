"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import { ArrowRight } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const destinations = [
  { 
    name: "Bali", 
    region: "Indonesia", 
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=compress&cs=tinysrgb&w=600&fit=crop" 
  },
  { 
    name: "Switzerland", 
    region: "Europe", 
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=compress&cs=tinysrgb&w=600&fit=crop" 
  },
  { 
    name: "Thailand", 
    region: "Asia", 
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=compress&cs=tinysrgb&w=600&fit=crop" 
  },
  { 
    name: "Kerala", 
    region: "India", 
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=compress&cs=tinysrgb&w=600&fit=crop" 
  },
  { 
    name: "Japan", 
    region: "Asia", 
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=compress&cs=tinysrgb&w=600&fit=crop" 
  },
  {
    name: "Maldives",
    region: "Asia",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=compress&cs=tinysrgb&w=600&fit=crop"
  },
  {
    name: "Paris",
    region: "Europe",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=compress&cs=tinysrgb&w=600&fit=crop"
  },
  {
    name: "Dubai",
    region: "Middle East",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=compress&cs=tinysrgb&w=600&fit=crop"
  },
  {
    name: "Manali",
    region: "India",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=compress&cs=tinysrgb&w=600&fit=crop"
  },
  {
    name: "Sydney",
    region: "Australia",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=compress&cs=tinysrgb&w=600&fit=crop"
  }
]

export function QuickDestinations() {
  const autoplayPlugin = React.useMemo(
    () => Autoplay({ delay: 3500, stopOnInteraction: false }),
    []
  )

  return (
    <section className="w-full py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative">
        
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <h2 className="text-3xl md:text-[2.65rem] font-helvetica font-bold text-[#0B1B3D] tracking-tight leading-tight">
            Top Destinations
          </h2>
          <Link 
            href="/destinations" 
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1.5"
          >
            <span>View all destinations</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Carousel Grid Wrapper */}
        <div className="relative group">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[autoplayPlugin]}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {destinations.map((dest, i) => (
                <CarouselItem 
                  key={i} 
                  className="pl-4 md:pl-6 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/5"
                >
                  <Link 
                    href={`/destinations/${dest.name.toLowerCase()}`}
                    className="block relative w-full h-[320px] sm:h-[360px] md:h-[420px] rounded-[1.75rem] overflow-hidden group/card shadow-md border border-slate-100 hover:shadow-lg transition-all duration-300"
                  >
                    {/* Background Destination Image */}
                    <Image
                      src={dest.image}
                      alt={`${dest.name}, ${dest.region}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />
 
                    {/* Dark gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10" />
 
                    {/* Destination Info text inside the card */}
                    <div className="absolute bottom-0 left-0 w-full p-6 z-20 flex flex-col justify-end">
                      <h3 className="text-white font-helvetica font-bold text-xl md:text-2xl tracking-tight leading-tight">
                        {dest.name}
                      </h3>
                      <p className="text-slate-300 text-sm font-sans font-medium mt-1 opacity-90">
                        {dest.region}
                      </p>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Arrow Controls overlapping edges */}
            <div className="block">
              <CarouselPrevious className="left-[-15px] md:left-[-24px] h-11 w-11 bg-white text-slate-700 border border-slate-150 shadow-md hover:bg-slate-50 hover:text-slate-900 transition-all opacity-100 hover:scale-105 active:-translate-y-1/2! z-30" />
              <CarouselNext className="right-[-15px] md:right-[-24px] h-11 w-11 bg-white text-slate-700 border border-slate-150 shadow-md hover:bg-slate-50 hover:text-slate-900 transition-all opacity-100 hover:scale-105 active:-translate-y-1/2! z-30" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  )
}
