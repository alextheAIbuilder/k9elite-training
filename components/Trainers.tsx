"use client";

import { motion } from "framer-motion";

const trainers = [
  {
    name: "David Reyes",
    title: "Master Trainer & Founder",
    certifications: ["CPDT-KA", "AKC Evaluator", "Schutzhund III"],
    bio: "20+ years in professional dog training. Former K9 handler for Austin PD. Trained over 800 dogs personally and built the K9 Elite methodology from the ground up.",
    specialties: ["Protection Work", "Aggression Rehab", "Police K9"],
    emoji: "🧑‍💼",
    initials: "DR",
    bg: "from-[#064E3B] to-[#047857]",
  },
  {
    name: "Sarah Chen",
    title: "Behavior Specialist",
    certifications: ["CBCC-KA", "MS Animal Behavior", "Fear Free Certified"],
    bio: "Holds a Master's in Animal Behavior from UC Davis. Specializes in complex behavioral cases — anxiety, reactivity, and trauma-recovery protocols.",
    specialties: ["Anxiety & Reactivity", "Behavior Modification", "Puppy Development"],
    emoji: "👩‍🔬",
    initials: "SC",
    bg: "from-[#1e3a5f] to-[#1d4ed8]",
  },
  {
    name: "Marcus Williams",
    title: "Agility & Sport Coach",
    certifications: ["CNWI", "NADAC Judge", "USDAA Competitor"],
    bio: "National agility competitor and certified nose work instructor. Brings competitive-level expertise to sport training and has coached three national championship teams.",
    specialties: ["Agility Courses", "Nose Work", "Sport Conditioning"],
    emoji: "🏃‍♂️",
    initials: "MW",
    bg: "from-[#7c2d12] to-[#b45309]",
  },
  {
    name: "Priya Sharma",
    title: "Service Dog Trainer",
    certifications: ["ADI Accredited", "IAADP Member", "PTSD Specialist"],
    bio: "Dedicated to the transformative power of service dogs. Trained 150+ certified service dogs for veterans, children with autism, and individuals with physical disabilities.",
    specialties: ["Medical Alert", "Psychiatric Service", "Public Access"],
    emoji: "🌟",
    initials: "PS",
    bg: "from-[#4a044e] to-[#7e22ce]",
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-[#f9fafb]">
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
              Meet The Team
            </span>
          </div>
          <h2 className="font-archivo font-black text-4xl md:text-5xl text-[#064E3B] mb-4">
            Elite Trainers.
            <br />
            Real Results.
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-xl mx-auto">
            Our trainers hold the industry&apos;s most respected certifications and bring decades
            of combined real-world experience.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Avatar */}
              <div className={`bg-gradient-to-br ${trainer.bg} p-8 flex flex-col items-center`}>
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-white font-archivo font-black text-2xl mb-3">
                  {trainer.initials}
                </div>
                <div className="text-white font-archivo font-bold text-lg text-center">{trainer.name}</div>
                <div className="text-white/60 font-inter text-xs text-center mt-1">{trainer.title}</div>
              </div>

              {/* Body */}
              <div className="p-6">
                {/* Certifications */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {trainer.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="bg-[#064E3B]/8 text-[#064E3B] font-inter text-xs px-2 py-0.5 rounded font-semibold"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                <p className="font-inter text-gray-500 text-sm leading-relaxed mb-4">{trainer.bio}</p>

                <div>
                  <div className="text-gray-400 font-inter text-xs uppercase tracking-widest mb-2">
                    Specialties
                  </div>
                  <ul className="space-y-1">
                    {trainer.specialties.map((s) => (
                      <li key={s} className="flex items-center gap-2 font-inter text-sm text-gray-600">
                        <span className="w-1 h-1 rounded-full bg-[#D2B48C]" />
                        {s}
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
