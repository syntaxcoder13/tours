"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Star, Trophy, Users, MapPin, Smile, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const stats = [
  { icon: Smile, value: "9.5L+", label: "Happy guests" },
  { icon: Trophy, value: "74.2K+", label: "Tours completed" },
  { icon: Users, value: "325+", label: "Tour Experts" },
  { icon: MapPin, value: "2.5k+", label: "Tour destinations" },
]

const reviews = [
  {
    id: 1,
    title: "Best of Thailand - Pune",
    rating: 5,
    tag: "Family",
    quote: "It was a memorable international trip to Thailand. We enjoyed a lot... Tour manager Shreyas Sawant was enthusiastic and helpful all the way.",
    author: "Ashwini",
    date: "Apr, 2026",
    manager: "Shreyas Sawant",
    managerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Shreyas"
  },
  {
    id: 2,
    title: "European Splendours",
    rating: 5,
    tag: "Family",
    quote: "Excellent Management, great care and an awesome experience. Would love to travel with Tours again and again!",
    author: "Venkataraman",
    date: "Apr, 2026",
    manager: "Kiran Jadhav",
    managerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kiran"
  },
  {
    id: 3,
    title: "Coorg Mysore Ooty",
    rating: 5,
    tag: "Customized Holidays",
    quote: "We went to Coorg, Mysore and Ooty customized tour arranged by Tours. It was awesome experience. Right from booking till end of tour...",
    author: "Hiren",
    date: "Apr, 2026",
    manager: "Rahul Sharma",
    managerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul"
  },
  {
    id: 4,
    title: "Japan Explorer",
    rating: 5,
    tag: "Cultural",
    quote: "Kyoto and Osaka were breathtaking. Everything was perfectly timed and the hotels were top-notch. Highly recommend Japan with them!",
    author: "Meera",
    date: "May, 2026",
    manager: "Satoshi Tanaka",
    managerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Satoshi"
  },
  {
    id: 5,
    title: "Exotic Bali Stay",
    rating: 5,
    tag: "Honeymoon",
    quote: "Our honeymoon in Bali was like a dream. The private villas and island hopping were perfectly organized. Thank you Tours!",
    author: "Arjun & Sneha",
    date: "May, 2026",
    manager: "Wayan Putra",
    managerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Wayan"
  },
  {
    id: 6,
    title: "Highlights of Kerala",
    rating: 5,
    tag: "Relaxation",
    quote: "The backwaters of Alleppey were so peaceful. The tour guide was very knowledgeable about the local culture. Great family trip.",
    author: "Rohan",
    date: "May, 2026",
    manager: "Anjali Nair",
    managerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali"
  }
]

function CarouselControls() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel()

  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        className="h-10 w-10 rounded-full border-2 border-[#FFB800] text-[#FFB800] hover:bg-[#FFB800] hover:text-[#0B1B3D] flex items-center justify-center transition-all duration-300 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#FFB800] cursor-pointer"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        disabled={!canScrollNext}
        className="h-10 w-10 rounded-full border-2 border-[#FFB800] text-[#FFB800] hover:bg-[#FFB800] hover:text-[#0B1B3D] flex items-center justify-center transition-all duration-300 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#FFB800] cursor-pointer"
        aria-label="Next testimonial"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}

export function Testimonials() {
  const plugin = React.useMemo(
    () => Autoplay({ delay: 4000, stopOnInteraction: false }),
    []
  )

  return (
    <section className="py-8 md:py-12 bg-gradient-to-br from-[#091530] via-[#0B1B3D] to-[#050C1C] overflow-hidden rounded-[2rem] md:rounded-[2.5rem] mx-4 md:mx-8 my-4 relative">
      {/* Background visual accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFB800]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFB800]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[plugin]}
          className="w-full"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column (Sticky Control Panel) */}
            <div className="lg:col-span-5 flex flex-col justify-center text-left">
              <Badge
                variant="outline"
                className="border-[#FFB800]/30 text-[#FFB800] bg-[#FFB800]/5 px-3 py-1 rounded-full text-[10px] md:text-xs font-semibold tracking-wider uppercase font-sans w-fit mb-2.5"
              >
                Testimonials
              </Badge>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-helvetica font-black tracking-tight leading-tight text-white max-w-xl">
                Trusted by <span className="text-[#FFB800]">Tours guests</span> across the World
              </h2>
              <p className="text-slate-400 font-sans text-xs md:text-sm max-w-md mt-1.5">
                Hear from our wonderful travellers who have experienced the magic of seamless journeys.
              </p>

              {/* Stats Compact Row (Single-line border-y bar) */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 my-5 text-xs font-sans border-y border-white/10 py-3 max-w-md">
                {stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="font-helvetica font-black text-[#FFB800] text-sm md:text-base leading-none">{stat.value}</span>
                    <span className="text-slate-300 text-[8px] font-bold uppercase tracking-wider whitespace-nowrap leading-none">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Actions Row */}
              <div className="flex flex-wrap items-center gap-3">
                <Button className="bg-transparent hover:bg-[#FFB800] text-[#FFB800] hover:text-slate-900 border-2 border-[#FFB800] font-helvetica font-black px-5 py-3.5 h-auto rounded-full shadow-lg hover:shadow-[#FFB800]/20 transition-all duration-300 hover:-translate-y-0.5 uppercase tracking-widest text-[9px] md:text-xs">
                  Read 15K+ Reviews
                </Button>
                <CarouselControls />
              </div>
            </div>

            {/* Right Column (Reviews Slider) */}
            <div className="lg:col-span-7 overflow-hidden relative">
              <CarouselContent className="-ml-3 md:-ml-4 py-1.5">
                {reviews.map((review) => (
                  <CarouselItem key={review.id} className="pl-3 md:pl-4 md:basis-1/2">
                    <div className="bg-white rounded-[1.75rem] rounded-tl-none p-4 md:p-5 h-full flex flex-col justify-between shadow-lg border-l-4 border-l-[#FFB800] border-y border-r border-slate-100 hover:border-y-[#FFB800]/40 hover:border-r-[#FFB800]/40 group/card transition-all duration-300 hover:-translate-y-1 relative overflow-hidden text-left">
                      <Quote className="absolute -top-3 -right-3 h-16 w-16 text-slate-100 opacity-60 group-hover/card:text-[#FFB800]/10 transition-colors duration-300 pointer-events-none" />

                      <div>
                        {/* Top rating and Tag */}
                        <div className="flex items-center justify-between mb-2.5 z-10 relative">
                          <div className="bg-slate-50 border border-slate-100 rounded-full px-2 py-0.5 flex items-center gap-0.5 shadow-sm">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="h-2.5 w-2.5 fill-[#FFB800] text-[#FFB800]" />
                            ))}
                          </div>
                          <Badge variant="outline" className="text-[8px] font-black border-amber-200 text-[#0B1B3D] bg-amber-50/50 py-0.5 px-2 rounded-full uppercase tracking-wider">
                            {review.tag}
                          </Badge>
                        </div>

                        {/* Destination breadcrumb/title */}
                        <div className="flex items-center gap-1 text-slate-400 mb-1">
                          <MapPin className="h-3 w-3 text-[#FFB800] shrink-0" />
                          <span className="text-[8px] font-bold uppercase tracking-wider font-sans leading-none">Tours Tour</span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xs md:text-sm font-helvetica font-black text-[#0B1B3D] mb-1.5 leading-tight line-clamp-1">
                          {review.title}
                        </h3>

                        {/* Quote */}
                        <p className="text-slate-600 font-sans text-xs md:text-sm leading-relaxed italic line-clamp-2 mb-3.5 relative z-10">
                          "{review.quote}"
                        </p>
                      </div>

                      <div>
                        {/* Upcoming Tour Dates Button */}
                        <div className="mb-2.5">
                          <button className="text-[8px] font-sans font-bold text-slate-400 hover:text-[#0B1B3D] uppercase tracking-wider underline underline-offset-4 decoration-[#FFB800]/40 hover:decoration-[#FFB800] transition-all text-left cursor-pointer font-semibold">
                            Upcoming Tour Dates
                          </button>
                        </div>

                        {/* Bottom author and manager section */}
                        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-sans font-black text-[#0B1B3D]">{review.author}</p>
                            <p className="text-[8px] font-medium text-slate-400 font-sans">{review.date}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Avatar className="h-7 w-7 border border-white shadow-md ring-1 ring-slate-100 shrink-0">
                              <AvatarImage src={review.managerAvatar} />
                              <AvatarFallback className="bg-amber-100 text-[#0B1B3D] font-bold text-[8px]">
                                {review.manager.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="text-left">
                              <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-0.5 font-sans">Manager</p>
                              <p className="text-[9px] font-black text-[#0B1B3D] whitespace-nowrap font-sans">{review.manager}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  )
}
