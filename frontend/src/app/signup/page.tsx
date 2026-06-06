"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  MapPin, 
  Briefcase, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  User
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

export default function SignupPage() {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false)
  const [agreeTerms, setAgreeTerms] = React.useState(false)

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      alert("Passwords do not match!")
      return
    }
    if (!agreeTerms) {
      alert("Please agree to the Terms of Service & Privacy Policy")
      return
    }
    alert(`Signing up with: ${email}`)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen bg-slate-50 font-helvetica">
      
      {/* Left Column: Premium Brand & Image Panel */}
      <div className="relative hidden lg:block lg:col-span-6 overflow-hidden">
        {/* Background Image */}
        <Image
          src="/login_hero.jpg"
          alt="Traveler looking at mountain lake"
          fill
          priority
          className="object-cover"
        />
        
        {/* Dark / Tint Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent z-10" />
        
        {/* Content Container */}
        <div className="absolute inset-0 z-20 flex flex-col justify-between p-12 text-white">
          
          {/* Logo & Brand */}
          <Link href="/" className="inline-flex items-center gap-3 group self-start">
            <div className="relative w-9 h-9 flex items-center justify-center">
              <svg
                className="w-9 h-9 text-[#FFB800] transition-transform group-hover:scale-105"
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
            <span className="text-2xl font-helvetica text-white tracking-wide font-medium">
              Tours
            </span>
          </Link>
          
          {/* Tagline / Middle Content */}
          <div className="space-y-6 max-w-lg">
            <h2 className="text-5xl font-helvetica font-black tracking-tight leading-tight">
              Begin Your <br />
              <span className="text-[#FFB800]">Next Adventure.</span>
            </h2>
            
            {/* Airplane Separator */}
            <div className="flex items-center gap-3 w-36 py-1">
              <div className="h-[2px] bg-[#FFB800]/60 flex-grow" />
              <span className="text-[#FFB800] text-sm transform rotate-45">✈</span>
              <div className="h-[2px] bg-[#FFB800]/60 flex-grow" />
            </div>
            
            <p className="text-slate-300 text-[15px] font-medium leading-relaxed">
              Create an account and unlock curated journeys, local tour experts, and flexible packages.
            </p>
          </div>
          
          {/* Bottom Statistics */}
          <div className="flex items-center gap-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/5 flex items-center justify-center text-[#FFB800]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-black text-white leading-none">1000+</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">Destinations</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/5 flex items-center justify-center text-[#FFB800]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-black text-white leading-none">150+</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">Tour Packages</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/5 flex items-center justify-center text-[#FFB800]">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-black text-white leading-none">50K+</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">Happy Travelers</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      {/* Right Column: Clean Sign Up Form Card */}
      <div className="lg:col-span-6 flex flex-col justify-between p-8 sm:p-12 md:p-16 min-h-screen relative bg-white">
        
        {/* Mobile Header Block */}
        <div className="flex items-center justify-between w-full lg:justify-end">
          <Link href="/" className="flex lg:hidden items-center gap-2 group">
            <svg
              className="w-7 h-7 text-[#FFB800]"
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
            <span className="text-xl font-helvetica text-slate-900 tracking-wide font-medium">
              Tours
            </span>
          </Link>
          
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            Already registered?{" "}
            <Link href="/login" className="text-[#FFB800] hover:text-amber-600 transition-colors font-bold">
              Sign In
            </Link>
          </p>
        </div>
        
        {/* Form Card */}
        <div className="w-full max-w-md mx-auto my-auto py-8">
          <div className="space-y-2 mb-8 text-left">
            <h1 className="text-3xl md:text-4xl font-helvetica font-black text-slate-900 leading-tight">
              Create an Account
            </h1>
            <p className="text-sm text-slate-500 font-medium font-helvetica">
              Explore custom packages and manage your travels
            </p>
          </div>
          
          <form onSubmit={handleSignup} className="space-y-4">
            {/* Full Name Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                  <User className="h-5 w-5" />
                </span>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full h-11 pl-12 pr-4 bg-white border-slate-200 hover:border-slate-300 focus:border-[#FFB800]/50 text-slate-900 font-helvetica rounded-xl focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                  <Mail className="h-5 w-5" />
                </span>
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-11 pl-12 pr-4 bg-white border-slate-200 hover:border-slate-300 focus:border-[#FFB800]/50 text-slate-900 font-helvetica rounded-xl focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
            </div>
            
            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                  <Lock className="h-5 w-5" />
                </span>
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-11 pl-12 pr-12 bg-white border-slate-200 hover:border-slate-300 focus:border-[#FFB800]/50 text-slate-900 font-helvetica rounded-xl focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                  <Lock className="h-5 w-5" />
                </span>
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full h-11 pl-12 pr-12 bg-white border-slate-200 hover:border-slate-300 focus:border-[#FFB800]/50 text-slate-900 font-helvetica rounded-xl focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            
            {/* Terms Checkbox */}
            <div className="flex items-start gap-2 text-xs sm:text-sm font-semibold select-none pt-1">
              <Checkbox 
                id="terms" 
                checked={agreeTerms} 
                onCheckedChange={(checked) => setAgreeTerms(!!checked)}
              />
              <label htmlFor="terms" className="text-slate-600 cursor-pointer leading-tight">
                I agree to the{" "}
                <Link href="/terms" className="text-[#FFB800] hover:text-amber-600 transition-colors">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-[#FFB800] hover:text-amber-600 transition-colors">
                  Privacy Policy
                </Link>
              </label>
            </div>
            
            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 mt-2 bg-[#FFB800] hover:bg-[#E5A500] text-black font-bold rounded-xl shadow-lg shadow-amber-500/10 transition-all duration-300 hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer border-none"
            >
              <span>Create Account</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5px]" />
            </Button>
          </form>
          
          {/* Divider */}
          <div className="relative my-6 flex items-center justify-center">
            <div className="h-px bg-slate-100 w-full absolute z-0" />
            <span className="relative z-10 px-4 bg-white text-xs font-bold text-slate-400 uppercase tracking-widest">
              OR
            </span>
          </div>
          
          {/* Social Sign Up Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => alert("Signing up with Google...")}
              className="w-full h-12 flex items-center justify-center gap-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl transition-all hover:border-slate-300 cursor-pointer"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5.04c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.68 14.93 1 12 1 7.24 1 3.2 3.73 1.24 7.74l3.75 2.91C5.9 7.64 8.7 5.04 12 5.04z"
                />
                <path
                  fill="#4285F4"
                  d="M23.45 12.27c0-.82-.07-1.61-.21-2.38H12v4.51h6.42c-.28 1.48-1.11 2.73-2.38 3.58l3.7 2.87c2.16-1.99 3.41-4.92 3.41-8.58z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.7-2.87c-1.03.69-2.35 1.11-3.7 1.11-3.3 0-6.1-2.6-7.01-5.61l-3.75 2.91C2.96 19.89 7.11 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M4.99 12.72c-.24-.72-.38-1.5-.38-2.3s.14-1.58.38-2.3L1.24 5.21C.45 6.81 0 8.6 0 10.5s.45 3.69 1.24 5.29l3.75-2.91z"
                />
              </svg>
              <span>Sign up with Google</span>
            </button>

            <button
              onClick={() => alert("Signing up with Facebook...")}
              className="w-full h-12 flex items-center justify-center gap-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl transition-all hover:border-slate-300 cursor-pointer"
            >
              <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Sign up with Facebook</span>
            </button>
          </div>
        </div>
        
        {/* Bottom Secure Tag */}
        <div className="flex items-center justify-center gap-2 text-slate-400 text-xs font-semibold select-none w-full border-t border-slate-50 pt-6">
          <ShieldCheck className="h-4 w-4 text-[#FFB800]" />
          <span>Your data is 100% secure with us</span>
        </div>
        
      </div>
    </div>
  )
}
