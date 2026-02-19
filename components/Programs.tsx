"use client";

import { motion } from "framer-motion";

const programs = [
  {
    icon: "🎓",
    title: "Obedience Training",
    level: "All Ages",
    duration: "6 Weeks",
    description:
      "Master sit, stay, heel, recall, and leash manners. Build a foundation of trust and reliable commands your dog will follow anywhere.",
    highlights: ["Basic & Advanced Commands", "Distraction Training", "Off-Leash Control"],
    color: "from-[#064E3B] to-[#047857]",
  },
  {
    icon: "🐶",
    title: "Puppy Academy",
    level: "8–16 Weeks",
    duration: "4 Weeks",
    description:
      "Critical socialization window training. Establish good habits early: bite inhibition, crate training, potty training, and confidence building.",
    highlights: ["Socialization Protocol", "Bite Inhibition", "Crate & Potty Training"],
    color: "from-[#065f46] to-[#059669]",
  },
  {
    icon: "⚡",
    title: "Aggression Rehab",
    level: "Adult Dogs",
    duration: "8 Weeks",
    description:
      "Science-based behavior modification for reactive and aggressive dogs. Safe, humane methods that address root causes — not just symptoms.",
    highlights: ["Root Cause Assessment", "Counter-Conditioning", "Safe Desensitization"],
    color: "from-[#1e3a5f] to-[#2563eb]",
  },
  {
    icon: "🛡️",
    title: "Protection Training",
    level: "Advanced",
    duration: "12 Weeks",
    description:
      "Personal protection and sport bite work (IPO/Schutzhund). Develops controlled, confident protection instincts in suitable working breeds.",
    highlights: ["Controlled Bite Work", "IPO/IGP Sport", "Personal Protection"],
    color: "from-[#1a1a2e] to-[#16213e]",
  },
  {
    icon: "🏃",
    title: "Agility Courses",
    level: "Intermediate",
    duration: "8 Weeks",
    description:
      "High-energy obstacle courses that build your dog's athleticism, focus, and teamwork. Compete or just have fun — both welcome.",
    highlights: ["Obstacle Navigation", "Speed & Accuracy", "Handler Teamwork"],
    color: "from-[#7c2d12] to-[#c2410c]",
  },
  {
    icon: "🌟",
    title: "Service Dog Training",
    level: "Specialized",
    duration: "16 Weeks",
    description:
      "Task-specific training for mobility assistance, medical alert, psychiatric support, and more. ADA compliant public access certification included.",
    highlights: ["Task-Specific Skills", "Public Access Cert", "Medical Alert Training"],
    color: "from-[#4a044e] to-[#7e22ce]",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#064E3B]/10 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#064E3B] font-inter text-sm font-semibold tracking-widest uppercase">
              Training Programs
            </span>
          </div>
          <h2 className="font-archivo font-black text-4xl md:text-5xl text-[#064E3B] leading-tight mb-4">
            Every Dog. Every Need.
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Six specialized programs designed by certified professionals. Whether it&apos;s a puppy
            finding its footing or a working dog fulfilling its purpose — we have the program.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programs.map((program) => (
            <motion.div
              key={program.title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-br ${program.color} p-6`}>
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{program.icon}</span>
                  <div className="text-right">
                    <div className="text-white/60 font-inter text-xs tracking-widest uppercase">
                      {program.level}
                    </div>
                    <div className="text-white font-archivo font-bold text-sm">
                      {program.duration}
                    </div>
                  </div>
                </div>
                <h3 className="font-archivo font-black text-xl text-white">{program.title}</h3>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p className="font-inter text-gray-500 text-sm leading-relaxed mb-5">
                  {program.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {program.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 font-inter text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#064E3B] flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <a
                  href="#enroll"
                  className="block w-full text-center bg-[#064E3B]/8 text-[#064E3B] hover:bg-[#064E3B] hover:text-white border border-[#064E3B]/20 hover:border-[#064E3B] rounded-lg py-2.5 font-archivo font-semibold text-sm transition-all duration-200"
                >
                  Enroll in This Program →
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
