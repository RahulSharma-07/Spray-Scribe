"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  PenTool, Image, ShoppingBag, Youtube, Code2,
  Sparkles, ArrowRight, CheckCircle2, MessageSquare,
} from "lucide-react";

const tools = [
  { label: "Blog Generator",      href: "/tools/blog-generator",     accent: "text-violet-400", bg: "bg-violet-500/08 border-violet-500/15 hover:border-violet-500/30", dot: "bg-violet-400", icon: PenTool },
  { label: "Instagram Captions",  href: "/tools/instagram-caption",  accent: "text-pink-400",   bg: "bg-pink-500/08 border-pink-500/15 hover:border-pink-500/30",     dot: "bg-pink-400",   icon: Image },
  { label: "Product Descriptions",href: "/tools/product-description",accent: "text-emerald-400",bg: "bg-emerald-500/08 border-emerald-500/15 hover:border-emerald-500/30",dot: "bg-emerald-400",icon: ShoppingBag },
  { label: "YouTube Suite",       href: "/tools/youtube-description",accent: "text-red-400",    bg: "bg-red-500/08 border-red-500/15 hover:border-red-500/30",         dot: "bg-red-400",    icon: Youtube },
  { label: "Code Assistant",      href: "/tools/code-assistant",     accent: "text-sky-400",    bg: "bg-sky-500/08 border-sky-500/15 hover:border-sky-500/30",         dot: "bg-sky-400",    icon: Code2 },
  { label: "AI Chat Mode",        href: "/signup",                   accent: "text-amber-400",  bg: "bg-amber-500/08 border-amber-500/15 hover:border-amber-500/30",   dot: "bg-amber-400",  icon: MessageSquare },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center hero-bg grid-overlay pt-20">
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-pink-600/08 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-sky-600/07 blur-[90px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/25 bg-teal-500/08 text-teal-300 text-xs font-semibold tracking-wide mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            AI content tools — 10 free credits on signup
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-7">
            Write better content.{" "}
            <span className="gradient-text">Ten times faster.</span>
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed max-w-xl mb-10">
            Six AI tools for the content you create every week — blogs, captions, YouTube, product copy, code, and chat. No subscriptions to start.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <Link
              href="/signup"
              className="btn-gradient inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white font-bold text-base shadow-xl shadow-indigo-500/25"
            >
              <Sparkles className="w-4 h-4" />
              Start free — no card needed
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl text-gray-300 font-semibold text-base hover:text-white border border-white/10 hover:border-white/20 transition-all"
            >
              See pricing
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-gray-500">
            {["10 free credits", "No credit card", "Cancel anytime"].map(item => (
              <span key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Tool pills */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-16 flex flex-wrap gap-2.5"
        >
          {tools.map(t => (
            <Link
              key={t.label}
              href={t.href}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${t.bg} ${t.accent}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${t.dot}`} />
              {t.label}
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
