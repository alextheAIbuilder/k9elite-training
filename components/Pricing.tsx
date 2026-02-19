"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Foundation",
    price: "$497",
    period: "per program",
    description: "Perfect for basic obedience and puppy training fundamentals.",
    features: [
      "6 group training sessions",
      "Printed training guide",
      "Email support for 30 days",
      "Graduation certificate",
      "Access to alumni Facebook group",
    ],
    notIncluded: ["Private sessions", "Home visits", "Video analysis"],
    highlight: false,
    cta: "Get Started",
  },
  {
    name: "Elite",
    price: "$1,197",
    period: "per program",
    description: "Our most popular package — perfect for serious behavior transformation.",
    features: [
      "Everything in Foundation",
      "6 private one-on-one sessions",
      "2 in-home training visits",
      "Video progress reviews",
      "Priority scheduling",
      "60-day post-grad support",
      "Free refresher session (90 days)",
    ],
    notIncluded: [],
    highlight: true,
    badge: "Most Popular",
    cta: "Enroll Now",
  },
  {
    name: "Immersion",
    price: "$2,997",
    period: "per program",
    description: "Board & train intensive — maximum results in minimum time.",
    features: [
      "Everything in Elite",
      "3-week board & train",
      "Daily training reports",
      "Video library of your dog's sessions",
      "Unlimited email & phone support",
      "3 transfer sessions with owner",
      "90-day follow-up guarantee",
      "Lifetime alumni membership",
    ],
    notIncluded: [],
    highlight: false,
    cta: "Apply Now",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-[#f9fafb]">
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
              Pricing
            </span>
          </div>
          <h2 className="font-archivo font-black text-4xl md:text-5xl text-[#064E3B] mb-4">
            Transparent Pricing.
            <br />
            No Surprises.
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-xl mx-auto">
            All packages include our written behavior guarantee. If your dog doesn&apos;t achieve
            program goals, we keep training for free.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`rounded-2xl overflow-hidden ${
                plan.highlight
                  ? "ring-2 ring-[#064E3B] shadow-2xl scale-[1.03] bg-[#064E3B]"
                  : "border border-gray-200 bg-white shadow-sm"
              }`}
            >
              {plan.badge && (
                <div className="bg-[#D2B48C] text-[#064E3B] text-center py-2 font-archivo font-bold text-xs tracking-widest uppercase">
                  {plan.badge}
                </div>
              )}

              <div className="p-8">
                <div className={`font-inter text-sm font-semibold tracking-widest uppercase mb-2 ${plan.highlight ? "text-[#D2B48C]" : "text-gray-400"}`}>
                  {plan.name}
                </div>
                <div className="flex items-end gap-1 mb-1">
                  <span className={`font-archivo font-black text-5xl ${plan.highlight ? "text-white" : "text-[#064E3B]"}`}>
                    {plan.price}
                  </span>
                </div>
                <div className={`font-inter text-sm mb-3 ${plan.highlight ? "text-white/50" : "text-gray-400"}`}>
                  {plan.period}
                </div>
                <p className={`font-inter text-sm leading-relaxed mb-8 ${plan.highlight ? "text-white/70" : "text-gray-500"}`}>
                  {plan.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-3 font-inter text-sm ${plan.highlight ? "text-white" : "text-gray-600"}`}>
                      <span className={`mt-0.5 flex-shrink-0 font-bold ${plan.highlight ? "text-[#D2B48C]" : "text-[#064E3B]"}`}>✓</span>
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className={`flex items-start gap-3 font-inter text-sm opacity-40 ${plan.highlight ? "text-white" : "text-gray-400"}`}>
                      <span className="mt-0.5 flex-shrink-0">—</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#enroll"
                  className={`block w-full text-center py-3.5 rounded-lg font-archivo font-bold text-sm transition-all duration-200 ${
                    plan.highlight
                      ? "bg-[#D2B48C] text-[#064E3B] hover:bg-white"
                      : "bg-[#064E3B] text-white hover:bg-[#047857]"
                  }`}
                >
                  {plan.cta} →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center font-inter text-gray-400 text-sm mt-8"
        >
          Payment plans available. Veteran & first responder discounts: 15% off all packages.{" "}
          <a href="#enroll" className="text-[#064E3B] underline">Contact us to learn more.</a>
        </motion.p>
      </div>
    </section>
  );
}
