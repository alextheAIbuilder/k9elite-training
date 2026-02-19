"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    number: "01",
    title: "Science-Based Methods",
    body: "We train exclusively with positive reinforcement and behavior science principles. No aversive tools, no fear — just clear communication and reward-based learning that lasts.",
  },
  {
    number: "02",
    title: "Dog-Centered Approach",
    body: "Every dog is an individual. We tailor training to each dog's temperament, breed characteristics, age, and history — creating a custom roadmap to success.",
  },
  {
    number: "03",
    title: "Handler Education",
    body: "Training the dog is only half the equation. We coach owners to become confident, consistent leaders — ensuring training holds up long after you leave our facility.",
  },
  {
    number: "04",
    title: "Ongoing Support",
    body: "Our relationship doesn't end at graduation. Lifetime access to our trainer network, monthly refresher classes, and alumni check-ins keep you and your dog on track.",
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-24 bg-[#064E3B] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-[20rem] font-black font-archivo text-white leading-none select-none">
          K9
        </div>
      </div>
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#D2B48C]/10 blur-2xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#D2B48C]/20 border border-[#D2B48C]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[#D2B48C] font-inter text-sm font-semibold tracking-widest uppercase">
                Our Philosophy
              </span>
            </div>
            <h2 className="font-archivo font-black text-4xl md:text-5xl text-white leading-tight mb-6">
              Discipline Through
              <br />
              <span className="text-[#D2B48C]">Understanding.</span>
            </h2>
            <p className="font-inter text-white/60 text-lg leading-relaxed mb-8">
              True obedience isn&apos;t forced — it&apos;s built. We believe every dog has the capacity
              for excellence when given clear, consistent, and compassionate guidance.
            </p>
            <p className="font-inter text-white/60 text-base leading-relaxed mb-10">
              Founded in 2009 by Master Trainer David Reyes, K9 Elite has pioneered a holistic
              training philosophy that treats dogs as intelligent partners — not subjects.
              Our methods are taught at veterinary schools and adopted by police K9 units nationwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3">
                <span className="text-2xl">🏆</span>
                <div>
                  <div className="text-white font-archivo font-bold text-sm">APDT Certified</div>
                  <div className="text-white/40 font-inter text-xs">Member since 2009</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3">
                <span className="text-2xl">🎖️</span>
                <div>
                  <div className="text-white font-archivo font-bold text-sm">AKC Partner</div>
                  <div className="text-white/40 font-inter text-xs">Evaluator Certified</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3">
                <span className="text-2xl">⭐</span>
                <div>
                  <div className="text-white font-archivo font-bold text-sm">Best of City</div>
                  <div className="text-white/40 font-inter text-xs">5 Years Running</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="flex gap-5 p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="font-archivo font-black text-3xl text-[#D2B48C]/30 leading-none flex-shrink-0 w-12">
                  {pillar.number}
                </div>
                <div>
                  <h3 className="font-archivo font-bold text-white text-lg mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="font-inter text-white/50 text-sm leading-relaxed">{pillar.body}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
