"use client"

import * as React from "react"
import Image from "next/image"
import { 
  Users, 
  Star, 
  ArrowRight, 
  Heart, 
  Briefcase, 
  Calendar, 
  Handshake, 
  MapPin, 
  Shield, 
  ChevronLeft, 
  ChevronRight 
} from "lucide-react"

const corporateServices = [
  { label: "Business Travel", icon: Briefcase },
  { label: "Team Outings", icon: Users },
  { label: "Conferences & Events", icon: Calendar },
  { label: "Incentive Tours", icon: Handshake }
]

const lovedTours = [
  { title: "Best of Kashmir", price: "24,999", guests: "17.7K", rating: "4.8", image: "https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { title: "Highlights of Kerala", price: "18,500", guests: "10.6K", rating: "4.7", image: "https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { title: "Best of Andaman", price: "32,000", guests: "8K", rating: "4.6", image: "https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { title: "Shimla Manali", price: "15,999", guests: "9.1K", rating: "4.7", image: "https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { title: "Singapore Thailand", price: "85,000", guests: "29K", rating: "4.8", image: "https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { title: "Best of Thailand", price: "45,000", guests: "24.3K", rating: "4.8", image: "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { title: "European Jewels", price: "2,10,000", guests: "12.1K", rating: "4.6", image: "https://images.pexels.com/photos/1461974/pexels-photo-1461974.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { title: "Singapore Malaysia", price: "72,000", guests: "14.7K", rating: "4.7", image: "https://images.pexels.com/photos/2341830/pexels-photo-2341830.jpeg?auto=compress&cs=tinysrgb&w=400" },
]

const statsData = [
  { value: "1,25,585+", label: "Happy Travellers", icon: Users },
  { value: "150+", label: "Destinations", icon: MapPin },
  { value: "1,000+", label: "Curated Packages", icon: Briefcase },
  { value: "4.8/5", label: "Guest Rating", icon: Shield }
]

export function CorporateAndMostLoved() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Panel: Corporate Tours */}
          <div className="lg:col-span-4 bg-[#0B1B3D] text-white rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
            
            {/* Outline Badge */}
            <div className="mb-6 flex">
              <span className="inline-flex items-center gap-1.5 border border-white/20 text-white/95 font-sans text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider bg-white/5">
                <Users className="h-3 w-3" />
                For Businesses
              </span>
            </div>

            {/* Title & Description */}
            <div className="space-y-3 mb-8">
              <h2 className="text-4xl md:text-[2.65rem] font-helvetica font-black tracking-tight leading-none text-left">
                Corporate <br />
                <span className="text-[#FFB800]">Tours (MICE)</span>
              </h2>
              <p className="text-slate-300 font-sans text-xs leading-relaxed max-w-sm text-left">
                End-to-end travel solutions for your teams, clients & partners.
              </p>
            </div>

            {/* Services Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8 text-center">
              {corporateServices.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <div key={index} className="flex flex-col items-center space-y-2">
                    <div className="h-11 w-11 rounded-full border border-white/25 flex items-center justify-center text-[#FFB800] bg-white/5 hover:border-[#FFB800] transition-colors duration-300">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="font-sans text-[9px] font-bold text-slate-300 leading-tight block max-w-[70px]">
                      {service.label}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Room Image */}
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-8 shadow-inner border border-white/10 shrink-0">
              <Image
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Corporate Boardroom Meeting"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>

            {/* Plan Button & Footer */}
            <div className="space-y-4 w-full mt-auto">
              <button className="w-full bg-[#FFB800] hover:bg-[#E5A500] text-black font-sans font-extrabold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 uppercase tracking-wider text-xs transition-all hover:shadow-lg duration-300 shrink-0">
                <span>Plan Your Corporate Tour</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <div className="flex items-center justify-center gap-1.5 font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                <Users className="h-3 w-3 text-[#FFB800]" />
                Trusted by 50+ corporates
              </div>
            </div>

          </div>

          {/* Right Panel: Most Loved */}
          <div className="lg:col-span-8 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between overflow-hidden shadow-2xs">
            
            {/* Top row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 w-full">
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-full bg-[#FFFDF6] border border-amber-100 flex items-center justify-center text-[#FFB800] shrink-0">
                  <Heart className="h-5 w-5 fill-current" />
                </div>
                <div className="text-left">
                  <h2 className="text-2xl md:text-3xl font-helvetica font-black text-[#0B1B3D] tracking-tight leading-none">
                    Most Loved by Our Guests
                  </h2>
                  <p className="text-slate-500 font-sans text-xs font-bold mt-1">
                    <span className="text-[#0B1B3D]">1,25,585</span> guests have travelled so far.
                  </p>
                </div>
              </div>

              {/* Arrow Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button className="h-9 w-9 rounded-full border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-slate-50 hover:text-black transition-colors" aria-label="Previous loved tour">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button className="h-9 w-9 rounded-full border border-[#FFB800] text-[#FFB800] flex items-center justify-center hover:bg-[#FFB800] hover:text-black transition-colors" aria-label="Next loved tour">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Grid of Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-8 flex-1">
              {lovedTours.map((tour, index) => (
                <div key={index} className="group cursor-pointer flex flex-col h-full">
                  
                  {/* Card Image */}
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-3 border border-slate-100 shadow-2xs">
                    <Image
                      src={tour.image}
                      alt={tour.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, 15vw"
                    />
                    
                    {/* Floating Price Tag */}
                    <div className="absolute top-2 left-2 z-10">
                      <span className="bg-black/55 backdrop-blur-xs text-white font-sans text-[9px] font-bold px-2.5 py-1 rounded-full border border-white/5 uppercase tracking-wider">
                        From ₹{tour.price}
                      </span>
                    </div>
                  </div>

                  {/* Details Block */}
                  <div className="space-y-1 text-left flex-1 flex flex-col justify-between">
                    <h3 className="text-[13px] font-helvetica font-bold text-[#0B1B3D] leading-tight line-clamp-1 group-hover:text-[#FFB800] transition-colors">
                      {tour.title}
                    </h3>
                    <div className="flex items-center justify-between gap-1 w-full pt-0.5">
                      <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                        {tour.guests} guests travelled
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-sans text-[10px] font-extrabold text-[#FFB800] shrink-0 leading-none">
                        <Star className="h-3 w-3 fill-current" />
                        {tour.rating}
                      </span>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Bottom Stats Banner */}
            <div className="bg-[#FFFDF6] border border-amber-100 rounded-3xl p-4 mt-auto grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
              {statsData.map((stat, index) => {
                const StatIcon = stat.icon
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-[#FFB800] text-black rounded-full p-2.5 flex items-center justify-center shrink-0">
                      <StatIcon className="h-5 w-5" />
                    </div>
                    <div className="text-left font-sans">
                      <div className="text-lg font-black text-[#0B1B3D] leading-none">{stat.value}</div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1 leading-none">{stat.label}</div>
                    </div>
                  </div>
                )
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
