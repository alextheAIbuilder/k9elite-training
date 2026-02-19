"use client";

import { motion } from "framer-motion";

const transformations = [
  {
    dogName: "Bruno",
    breed: "German Shepherd, 3 yrs",
    program: "Aggression Rehab",
    duration: "8 weeks",
    before: {
      title: "Before Training",
      issues: ["Lunged at strangers", "Growled at other dogs", "Pulled constantly on leash", "Refused commands"],
      emoji: "😤",
    },
    after: {
      title: "After Training",
      wins: ["Calm around strangers", "Dog-friendly walks", "Perfect leash manners", "100% command reliability"],
      emoji: "😌",
    },
    quote: '"We were terrified to walk him. Now Bruno is the calmest dog at the park."',
    owner: "— The Martinez Family",
  },
  {
    dogName: "Daisy",
    breed: "Labrador, 8 months",
    program: "Puppy Academy",
    duration: "4 weeks",
    before: {
      title: "Before Training",
      issues: ["Destroyed furniture", "Nonstop jumping", "Zero bite inhibition", "No crate tolerance"],
      emoji: "🙈",
    },
    after: {
      title: "After Training",
      wins: ["Settled & calm indoors", "Four-on-floor greeting", "Soft mouth play", "Loves her crate"],
      emoji: "🐶",
    },
    quote: '"From hurricane puppy to model dog in one month. I still can\'t believe it."',
    owner: "— Sarah T., Austin TX",
  },
  {
    dogName: "Rex",
    breed: "Belgian Malinois, 2 yrs",
    program: "Protection Training",
    duration: "12 weeks",
    before: {
      title: "Before Training",
      issues: ["Unfocused & overstimulated", "No bite control", "Handler dependency issues", "Inconsistent drive"],
      emoji: "⚡",
    },
    after: {
      title: "After Training",
      wins: ["Sharp, controlled alerting", "Clean bite & out", "Independent confidence", "IPO1 title earned"],
      emoji: "🏅",
    },
    quote: '"Rex passed his IPO1 trial with top scores. K9 Elite made it happen."',
    owner: "— James K., Sport Handler",
  },
];

export default function BeforeAfter() {
  return (
    <section id="transformations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#064E3B]/10 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#064E3B] font-inter text-sm font-semibold tracking-widest uppercase">
              Real Transformations
            </span>
          </div>
          <h2 className="font-archivo font-black text-4xl md:text-5xl text-[#064E3B] mb-4">
            Before & After.
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-xl mx-auto">
            See what&apos;s possible. These aren&apos;t cherry-picked — this is what happens when
            science meets dedication.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="space-y-10">
          {transformations.map((t, i) => (
            <motion.div
              key={t.dogName}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
            >
              <div className="grid lg:grid-cols-3">
                {/* Dog Info */}
                <div className="bg-[#064E3B] p-8 flex flex-col justify-between">
                  <div>
                    <div className="text-5xl mb-4">🐕</div>
                    <h3 className="font-archivo font-black text-2xl text-white mb-1">{t.dogName}</h3>
                    <p className="font-inter text-white/60 text-sm mb-4">{t.breed}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-[#D2B48C]/20 text-[#D2B48C] font-inter text-xs px-3 py-1 rounded-full">
                        {t.program}
                      </span>
                      <span className="bg-white/10 text-white font-inter text-xs px-3 py-1 rounded-full">
                        {t.duration}
                      </span>
                    </div>
                  </div>
                  <blockquote className="mt-8">
                    <p className="font-inter text-white/80 text-sm leading-relaxed italic mb-2">
                      {t.quote}
                    </p>
                    <cite className="text-[#D2B48C] font-inter text-xs">{t.owner}</cite>
                  </blockquote>
                </div>

                {/* Before */}
                <div className="p-8 border-r border-gray-200">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl">{t.before.emoji}</span>
                    <div>
                      <div className="font-archivo font-bold text-gray-800 text-lg">{t.before.title}</div>
                      <div className="w-16 h-1 bg-red-200 rounded mt-1" />
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {t.before.issues.map((issue) => (
                      <li key={issue} className="flex items-start gap-3 font-inter text-gray-500 text-sm">
                        <span className="text-red-400 mt-0.5 flex-shrink-0">✗</span>
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* After */}
                <div className="p-8 bg-[#f0fdf4]">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl">{t.after.emoji}</span>
                    <div>
                      <div className="font-archivo font-bold text-[#064E3B] text-lg">{t.after.title}</div>
                      <div className="w-16 h-1 bg-[#064E3B] rounded mt-1" />
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {t.after.wins.map((win) => (
                      <li key={win} className="flex items-start gap-3 font-inter text-gray-600 text-sm">
                        <span className="text-[#064E3B] mt-0.5 flex-shrink-0">✓</span>
                        {win}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
