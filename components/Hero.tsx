"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#022c22]">
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#064E3B] via-[#022c22] to-black opacity-90" />

      {/* Decorative diagonal shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#064E3B]/30 skew-x-6 origin-top-right" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#D2B48C]/5 blur-3xl" />
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-[#064E3B]/40 blur-3xl" />

      {/* German Shepherd SVG illustration */}
      <div className="absolute right-0 bottom-0 w-1/2 h-full flex items-end justify-end opacity-20 md:opacity-30 pointer-events-none select-none">
        <svg viewBox="0 0 400 500" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Simplified dog silhouette */}
          <ellipse cx="200" cy="350" rx="120" ry="80" fill="#D2B48C" opacity="0.6"/>
          <circle cx="280" cy="220" r="60" fill="#D2B48C" opacity="0.6"/>
          {/* Ears */}
          <polygon points="250,170 230,110 290,150" fill="#c4a070" opacity="0.8"/>
          <polygon points="310,165 300,105 340,145" fill="#c4a070" opacity="0.8"/>
          {/* Legs */}
          <rect x="140" y="400" width="25" height="80" rx="12" fill="#D2B48C" opacity="0.5"/>
          <rect x="175" y="410" width="25" height="80" rx="12" fill="#D2B48C" opacity="0.5"/>
          <rect x="235" y="400" width="25" height="80" rx="12" fill="#D2B48C" opacity="0.5"/>
          <rect x="270" y="410" width="25" height="80" rx="12" fill="#D2B48C" opacity="0.5"/>
          {/* Tail */}
          <path d="M80 330 Q40 280 60 240 Q80 200 100 230 Q80 260 90 310 Z" fill="#D2B48C" opacity="0.5"/>
          {/* Snout */}
          <ellipse cx="325" cy="255" rx="30" ry="20" fill="#c4a070" opacity="0.7"/>
          {/* Eye */}
          <circle cx="295" cy="210" r="8" fill="#022c22" opacity="0.8"/>
          <circle cx="298" cy="208" r="3" fill="white" opacity="0.6"/>
        </svg>
      </div>

      {/* Paw print watermarks */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute text-white/5 text-6xl pointer-events-none select-none"
          style={{
            left: `${10 + i * 18}%`,
            top: `${20 + (i % 3) * 25}%`,
            transform: `rotate(${i * 15}deg)`,
          }}
        >
          🐾
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#D2B48C]/20 border border-[#D2B48C]/40 rounded-full px-4 py-1.5 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#D2B48C] animate-pulse" />
            <span className="text-[#D2B48C] font-inter text-sm font-medium tracking-widest uppercase">
              Certified Professional Trainers
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-archivo font-black text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-6"
          >
            Transform
            <br />
            <span className="text-[#D2B48C]">Your Dog's</span>
            <br />
            Behavior.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="font-inter text-lg text-white/70 leading-relaxed mb-10 max-w-xl"
          >
            From basic obedience to advanced protection training — our elite
            certified trainers build confident, well-behaved dogs using proven
            science-based methods. Results guaranteed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <a
              href="#enroll"
              className="bg-[#D2B48C] text-[#064E3B] px-8 py-4 rounded font-archivo font-bold text-base tracking-wide hover:bg-white transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Start Training Today
            </a>
            <a
              href="#programs"
              className="border border-white/30 text-white px-8 py-4 rounded font-archivo font-semibold text-base tracking-wide hover:border-[#D2B48C] hover:text-[#D2B48C] transition-all duration-200"
            >
              View Programs
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap gap-8"
          >
            {[
              { value: "2,400+", label: "Dogs Trained" },
              { value: "98%", label: "Success Rate" },
              { value: "15+", label: "Years Experience" },
              { value: "12", label: "Certified Trainers" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-archivo font-black text-3xl text-[#D2B48C] leading-none">
                  {stat.value}
                </div>
                <div className="font-inter text-xs text-white/50 tracking-widest uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 80L48 66.7C96 53.3 192 26.7 288 20C384 13.3 480 26.7 576 33.3C672 40 768 40 864 36.7C960 33.3 1056 26.7 1152 30C1248 33.3 1344 46.7 1392 53.3L1440 60V80H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
