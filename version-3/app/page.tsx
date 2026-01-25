"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import logo from '../public/img/brstore.png'; 
import { gradient } from "@/components/Gradient";
import { useEffect } from "react";
import Image from "next/image";

export default function Home() {
  useEffect(() => {
    gradient.initGradient("#gradient-canvas");
  }, []);

  return (
    <AnimatePresence>
      <div className="min-h-screen w-screen flex flex-col relative bg-[#F2F3F5] font-sans overflow-x-hidden">
        
        {/* Animated Grain Overlay */}
        <svg
          style={{ filter: "contrast(120%) brightness(100%)" }}
          className="fixed z-[1] w-full h-full opacity-[20%] pointer-events-none"
        >
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>

        {/* Navigation / Header */}
        <nav className="fixed top-0 w-full z-[200] px-6 py-6 flex justify-between items-center backdrop-blur-md border-b border-black/5 bg-white/30">
          {/* LOGO MADE BIGGER HERE */}
          <div className="scale-110 md:scale-125 origin-left">
            <Image src={logo} alt="BR Store" width={180} priority className="hover:opacity-80 transition-opacity w-auto h-auto" />
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-bold text-[#1E2B3A]/70 uppercase tracking-tight">
            <Link href="https://app.buildandrun.net/company" className="hover:text-[#407BBF] transition-colors">Solutions</Link>
            <Link href="https://app.buildandrun.net/plan" className="hover:text-[#407BBF] transition-colors">Pricing</Link>
            <Link href="https://app.buildandrun.net/projects" className="hover:text-[#407BBF] transition-colors">Docs</Link>
          </div>
          <Link href="https://admin.buildandrun.net/login" className="bg-[#1E2B3A] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-xl transition-all active:scale-95">
            Login
          </Link>
        </nav>

        <main className="relative z-[100] flex flex-col items-start justify-center min-h-screen px-6 md:px-24 pt-32 pb-48">
          
          {/* Hero Section */}
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">New: Cloud V2 Hosting</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[14vw] md:text-[100px] font-black text-[#1E2B3A] leading-[0.9] tracking-tighter mb-8"
            >
              Launch your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#407BBF] to-[#2D4E8A]">
                Digital Empire.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-2xl text-[#1E2B3A]/60 max-w-xl mb-12 leading-relaxed font-medium"
            >
              The most powerful hosting platform for modern businesses. Build, scale, and conquer with one click.
            </motion.p>

            {/* CTA Group */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-5"
            >
              <Link
                href="https://app.buildandrun.net/plan"
                className="group relative px-10 py-5 bg-[#1E2B3A] text-white rounded-2xl font-black transition-all hover:scale-105 hover:shadow-[0_20px_50px_rgba(8,112,184,0.4)] flex items-center gap-3"
              >
                Get Started Free
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                   <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="https://app.buildandrun.net/"
                className="px-10 py-5 bg-white/40 backdrop-blur-md border border-black/5 text-[#1E2B3A] rounded-2xl font-black hover:bg-white transition-all shadow-sm"
              >
                View Demo
              </Link>
            </motion.div>
          </div>

          {/* Feature Bento Mini-Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20 w-full max-w-4xl">
            <div className="p-8 rounded-[2rem] bg-white/40 border border-white/60 backdrop-blur-sm hover:bg-white/80 transition-all shadow-sm group">
              <h3 className="font-black text-xl text-[#1E2B3A] mb-3 group-hover:text-[#407BBF] transition-colors">99.9% Uptime</h3>
              <p className="text-md text-[#1E2B3A]/60 font-semibold leading-snug">Your business never sleeps. Neither do our industrial-grade servers.</p>
            </div>
            <div className="p-8 rounded-[2rem] bg-white/40 border border-white/60 backdrop-blur-sm hover:bg-white/80 transition-all shadow-sm group">
              <h3 className="font-black text-xl text-[#1E2B3A] mb-3 group-hover:text-[#407BBF] transition-colors">Instant Deployment</h3>
              <p className="text-md text-[#1E2B3A]/60 font-semibold leading-snug">Push to production instantly. Go from idea to live URL in seconds.</p>
            </div>
          </div>
        </main>

        {/* The "Wow" Gradient Background */}
        <motion.canvas
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          id="gradient-canvas"
          className="fixed top-0 right-0 w-[100%] md:w-[70%] h-full z-0 opacity-80"
          style={{
            clipPath: "polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        />

        {/* --- FIXED LOGOS SECTION --- */}
        <footer className="fixed bottom-0 w-full bg-white/80 backdrop-blur-2xl z-[150] py-8 border-t border-black/5 shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 px-10">
            <span className="text-[11px] uppercase tracking-[0.2em] font-black text-[#1E2B3A]/50">Trusted by Tech Leaders</span>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Google */}
                <svg className="h-6 w-auto" viewBox="0 0 24 24" fill="#1E2B3A" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                {/* Meta */}
                <svg className="h-6 w-auto" viewBox="0 0 24 24" fill="#1E2B3A"><path d="M14.682 15.176c-1.42 0-2.32-.986-2.682-2.176-.362 1.19-.938 2.176-2.682 2.176-1.558 0-2.607-.986-2.607-2.738 0-1.751 1.049-2.738 2.607-2.738 1.421 0 2.32.986 2.682 2.176.362-1.19.938-2.176 2.682-2.176 1.558 0 2.607.986 2.607 2.738 0 1.751-1.049 2.738-2.607 2.738zM24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0s12 5.373 12 12zM9.318 8.163c-2.308 0-4.145 1.706-4.145 3.837 0 2.131 1.837 3.837 4.145 3.837.95 0 1.764-.325 2.682-.962.918.637 1.732.962 2.682.962 2.308 0 4.145-1.706 4.145-3.837 0-2.131-1.837-3.837-4.145-3.837-.95 0-1.764.325-2.682.962-.918-.637-1.732-.962-2.682-.962z"/></svg>
                {/* Apple */}
                <svg className="h-7 w-auto" viewBox="0 0 384 512" fill="#1E2B3A"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
            </div>
          </div>
        </footer>
      </div>
    </AnimatePresence>
  );
}