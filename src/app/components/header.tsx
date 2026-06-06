"use client"

import * as React from "react"
import Link from "next/link"
import {
  Phone,
  User,
  ChevronDown,
  Menu,
  Mail,
  Building2,
  Headset,
  ChevronRight,
  MapPin,
  Palmtree,
  Mountain,
  Heart,
  Briefcase,
  Anchor,
  Zap,
  Camera,
  Backpack,
  ShieldCheck,
  CreditCard,
  Plane,
  Hotel,
  Luggage,
  GraduationCap
} from "lucide-react"

import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const domesticCollections = [
  {
    title: "Leisure & Holiday",
    icon: <Palmtree className="h-4 w-4" />,
    items: ["Manali & Shimla", "Goa & Pondicherry", "Jaisalmer Desert", "Kerala Backwaters"],
  },
  {
    title: "Adventure & Wildlife",
    icon: <Mountain className="h-4 w-4" />,
    items: ["Trekking & Camping", "River rafting & Skiing", "Bike expeditions", "Wildlife safaris"],
  },
  {
    title: "Spiritual & Cultural",
    icon: <MapPin className="h-4 w-4" />,
    items: ["Kedarnath Temple", "Vaishno Devi", "Char Dham Yatra", "Heritage Walks"],
  }
]

const internationalCollections = [
  {
    title: "Popular Getaways",
    icon: <Anchor className="h-4 w-4" />,
    items: ["Thailand & Dubai", "Singapore & Maldives", "Switzerland Alps", "Japan Cherry Blossom"],
  },
  {
    title: "Luxury & Cruises",
    icon: <Anchor className="h-4 w-4" />,
    items: ["International Cruises", "River Cruises", "Yacht Vacations", "Island Resorts"],
  },
  {
    title: "Global Adventure",
    icon: <Zap className="h-4 w-4" />,
    items: ["Snow Adventures", "Skydiving & Scuba", "Northern Lights", "European Luxury"],
  }
]

const specialityTours = [
  {
    title: "Romance & Family",
    items: ["Honeymoon Packages", "Romantic dinners", "School & College trips", "Family outings"],
  },
  {
    title: "Events & Weddings",
    items: ["Destination Weddings", "Beach & Palace Weddings", "Wellness Retreats", "Spa Holidays"],
  },
  {
    title: "Educational & Budget",
    items: ["Study Tours", "Backpacking Europe", "Hostel stays", "Group departures"],
  }
]

const servicesData = [
  { title: "Visa Assistance", icon: <ShieldCheck className="h-4 w-4" /> },
  { title: "Passport Guidance", icon: <CreditCard className="h-4 w-4" /> },
  { title: "Flight Booking", icon: <Plane className="h-4 w-4" /> },
  { title: "Hotel Booking", icon: <Hotel className="h-4 w-4" /> },
  { title: "Travel Insurance", icon: <ShieldCheck className="h-4 w-4" /> },
  { title: "Local Transport", icon: <Luggage className="h-4 w-4" /> },
]

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  if (pathname === "/login" || pathname === "/signup") return null

  const triggerClasses = "bg-transparent! hover:bg-white/10! text-slate-200! hover:text-white! data-[state=open]:bg-white/10! data-[state=open]:text-white! focus:bg-transparent! active:bg-transparent! h-10 text-[15px] font-medium transition-all px-4 rounded-full gap-1 cursor-pointer"

  return (
    <header className="w-full bg-[#0a192f]/25 backdrop-blur-xl border-b border-white/10 shadow-md fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300 font-helvetica">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-4">

        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Custom SVG logo from the screenshot */}
            <svg
              className="w-8 h-8 text-[#FFB800] transition-transform group-hover:scale-105"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Outer square */}
              <rect x="3" y="3" width="18" height="18" rx="1.5" />
              {/* Vertical divider */}
              <line x1="10" y1="3" x2="10" y2="21" />
              {/* Horizontal divider on right side */}
              <line x1="10" y1="13" x2="21" y2="13" />
              {/* Inner grid/scale markers in bottom-left */}
              <line x1="6.5" y1="15" x2="6.5" y2="18" strokeWidth="1.5" />
              <line x1="5" y1="16.5" x2="8" y2="16.5" strokeWidth="1.5" />
            </svg>
          </div>
          <span className="text-2xl font-helvetica text-white tracking-wide font-medium">Tours</span>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden md:block">
          <NavigationMenu viewport={false} className="max-w-none">
            <NavigationMenuList className="gap-1.5">

              {/* Destinations */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerClasses}>
                  Destinations
                </NavigationMenuTrigger>
                <NavigationMenuContent className="p-0! border-none! bg-transparent! shadow-none! pt-2 left-0! md:left-[-120px]!">
                  <div className="w-[min(90vw,800px)] p-6 bg-[#0c1e35]/85 backdrop-blur-xl text-white border border-white/10 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                    <div className="grid grid-cols-2 gap-8">
                      {/* Domestic Section */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFB800] mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                          <MapPin className="h-4 w-4" /> Domestic Trips
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          {domesticCollections.map((col) => (
                            <div key={col.title} className="space-y-1.5">
                              <p className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">{col.title}</p>
                              <ul className="space-y-1">
                                {col.items.map((item) => (
                                  <li key={item} className="text-xs text-slate-400 hover:text-[#FFB800] cursor-pointer transition-colors duration-150">
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* International Section */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                          <Anchor className="h-4 w-4" /> International
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          {internationalCollections.map((col) => (
                            <div key={col.title} className="space-y-1.5">
                              <p className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">{col.title}</p>
                              <ul className="space-y-1">
                                {col.items.map((item) => (
                                  <li key={item} className="text-xs text-slate-400 hover:text-sky-400 cursor-pointer transition-colors duration-150">
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Packages */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerClasses}>
                  Packages
                </NavigationMenuTrigger>
                <NavigationMenuContent className="p-0! border-none! bg-transparent! shadow-none! pt-2 left-0! md:left-[-100px]!">
                  <div className="w-[min(90vw,600px)] p-6 bg-[#0c1e35]/85 backdrop-blur-xl text-white border border-white/10 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                    <div className="grid grid-cols-3 gap-6">
                      {specialityTours.map((col) => (
                        <div key={col.title} className="space-y-3">
                          <p className="text-xs font-bold uppercase tracking-widest text-[#FFB800] pb-1.5 border-b border-white/10">{col.title}</p>
                          <ul className="space-y-1.5">
                            {col.items.map((item) => (
                              <li key={item} className="text-xs text-slate-400 hover:text-white cursor-pointer transition-colors duration-150">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Experiences */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerClasses}>
                  Experiences
                </NavigationMenuTrigger>
                <NavigationMenuContent className="p-0! border-none! bg-transparent! shadow-none! pt-2 left-0! md:left-[-80px]!">
                  <div className="w-[min(90vw,450px)] p-6 bg-[#0c1e35]/85 backdrop-blur-xl text-white border border-white/10 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFB800] mb-4 pb-1.5 border-b border-white/10">Travel Services & Add-ons</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {servicesData.map((s) => (
                        <div key={s.title} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group/service">
                          <span className="text-[#FFB800] group-hover/service:scale-105 transition-transform">{s.icon}</span>
                          <span className="text-xs text-slate-300 group-hover/service:text-white transition-colors">{s.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Corporate */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerClasses}>
                  Corporate
                </NavigationMenuTrigger>
                <NavigationMenuContent className="p-0! border-none! bg-transparent! shadow-none! pt-2 left-0! md:left-[-80px]!">
                  <div className="w-[min(90vw,500px)] p-6 bg-[#0c1e35]/85 backdrop-blur-xl text-white border border-white/10 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFB800] flex items-center gap-2 pb-1.5 border-b border-white/10">
                          <Briefcase className="h-4 w-4" /> Business Retreats
                        </h4>
                        <ul className="space-y-1.5">
                          {["MICE Tours", "Corporate Retreats", "Trade Exhibitions", "Team Building Outings"].map((item) => (
                            <li key={item} className="text-xs text-slate-400 hover:text-white cursor-pointer transition-colors duration-150">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-pink-400 flex items-center gap-2 pb-1.5 border-b border-white/10">
                          <Heart className="h-4 w-4" /> Weddings & Galas
                        </h4>
                        <ul className="space-y-1.5">
                          {["Destination Weddings", "Palace Weddings", "Beach Receptions", "Anniversary Galas"].map((item) => (
                            <li key={item} className="text-xs text-slate-400 hover:text-white cursor-pointer transition-colors duration-150">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* About Us */}
              <NavigationMenuItem>
                <Link href="#about" className="bg-transparent hover:bg-white/5 text-slate-200 hover:text-white h-10 text-[15px] font-medium transition-all px-4 rounded-full flex items-center justify-center cursor-pointer">
                  About Us
                </Link>
              </NavigationMenuItem>

            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right: Contact & Login */}
        <div className="hidden md:flex items-center gap-6">
          {/* Phone call details */}
          <div className="flex items-center">
            <a href="tel:+918054865240" className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors duration-200 group">
              <div className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white group-hover:border-white/40 group-hover:bg-white/10 transition-all">
                <Phone className="h-3.5 w-3.5" />
              </div>
              <span className="text-sm font-medium tracking-wide">+91 805 486 5240</span>
            </a>
          </div>

          {/* Login button */}
          <Link href="/login" className="flex items-center gap-2 border border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 rounded-xl px-5 py-2.5 text-white transition-all text-sm font-medium btn-splash-light-white">
            <User className="h-4 w-4 text-slate-300" />
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-[#0a192f]/90 backdrop-blur-xl text-white border-l border-white/10 overflow-y-auto p-6 font-helvetica">
              <div className="space-y-8 mt-6">
                <div className="flex items-center gap-2.5 pb-6 border-b border-white/10">
                  <svg
                    className="w-8 h-8 text-[#FFB800]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="1.5" />
                    <line x1="10" y1="3" x2="10" y2="21" />
                    <line x1="10" y1="13" x2="21" y2="13" />
                  </svg>
                  <span className="text-xl font-helvetica text-white tracking-wide font-medium">Tours</span>
                </div>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="destinations" className="border-b-white/10">
                    <AccordionTrigger className="text-sm font-medium hover:text-[#FFB800] py-4">Destinations</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 py-2 pl-2">
                        <div className="space-y-1">
                          <p className="text-[11px] font-bold text-[#FFB800] uppercase tracking-wider">Domestic</p>
                          {domesticCollections.map(c => (
                            <Link key={c.title} href="#" className="block py-1 text-xs text-slate-400 hover:text-white" onClick={() => setIsOpen(false)}>{c.title}</Link>
                          ))}
                        </div>
                        <div className="space-y-1 pt-2">
                          <p className="text-[11px] font-bold text-sky-400 uppercase tracking-wider">International</p>
                          {internationalCollections.map(c => (
                            <Link key={c.title} href="#" className="block py-1 text-xs text-slate-400 hover:text-white" onClick={() => setIsOpen(false)}>{c.title}</Link>
                          ))}
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="packages" className="border-b-white/10">
                    <AccordionTrigger className="text-sm font-medium hover:text-[#FFB800] py-4">Packages</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-1 py-2 pl-2">
                        {specialityTours.map(c => (
                          <Link key={c.title} href="#" className="block py-1 text-xs text-slate-400 hover:text-white" onClick={() => setIsOpen(false)}>{c.title}</Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="experiences" className="border-b-white/10">
                    <AccordionTrigger className="text-sm font-medium hover:text-[#FFB800] py-4">Experiences</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-1 py-2 pl-2">
                        {servicesData.map(s => (
                          <Link key={s.title} href="#" className="block py-1 text-xs text-slate-400 hover:text-white" onClick={() => setIsOpen(false)}>{s.title}</Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="corporate" className="border-b-white/10">
                    <AccordionTrigger className="text-sm font-medium hover:text-[#FFB800] py-4">Corporate</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-1 py-2 pl-2">
                        {["Corporate Retreats", "MICE tours", "Destination Weddings"].map(item => (
                          <Link key={item} href="#" className="block py-1 text-xs text-slate-400 hover:text-white" onClick={() => setIsOpen(false)}>{item}</Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="pt-4">
                  <Link href="#about" className="block py-3 text-sm font-medium text-slate-200 hover:text-white" onClick={() => setIsOpen(false)}>
                    About Us
                  </Link>
                </div>

                <div className="pt-8 border-t border-white/10 space-y-4">
                  <a href="tel:+918054865240" className="flex items-center gap-3 text-slate-300">
                    <Phone className="h-4 w-4 text-[#FFB800]" />
                    <span className="text-sm font-medium">+91 805 486 5240</span>
                  </a>
                  <Link href="/login" className="flex items-center justify-center gap-2 w-full border border-white/20 bg-white/5 hover:bg-white/10 rounded-full py-2.5 text-white transition-all text-sm font-medium" onClick={() => setIsOpen(false)}>
                    <User className="h-4 w-4" />
                    <span>Login</span>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
