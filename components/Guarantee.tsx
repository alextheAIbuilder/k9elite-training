"use client";

import { motion } from "framer-motion";

export default function Guarantee() {
  return (
    <section className="py-20 bg-[#D2B48C]/15">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl p-10 md:p-16 shadow-xl text-center relative overflow-hidden"
        >
          {/* Background paws */}
          <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none">
            <span className="text-[20rem]">🐾</span>
          </div>

          {/* Border accent */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#064E3B] via-[#D2B48C] to-[#064E3B]" />

          <div className="relative z-10">
            <div className="w-20 h-20 rounded-full bg-[#064E3B]/10 flex items-center justify-center text-4xl mx-auto mb-6">
              🛡️
            </div>
            <div className="inline-flex items-center gap-2 bg-[#064E3B]/10 rounded-full px-4 py-1.5 mb-4">
              <span className="text-[#064E3B] font-inter text-sm font-semibold tracking-widest uppercase">
                Our Promise
              </span>
            </div>
            <h2 className="font-archivo font-black text-3xl md:text-4xl text-[#064E3B] mb-6">
              The K9 Elite Guarantee
            </h2>
            <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              We stand behind our training 100%. If your dog doesn&apos;t achieve the stated
              program goals within the training period, we continue working with you at
              <span className="font-bold text-[#064E3B]"> absolutely no additional charge</span> until
              those goals are met.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                { icon: "✅", title: "Results Guaranteed", body: "We write down your goals and hold ourselves accountable to them." },
                { icon: "🔄", title: "Free Continuation", body: "Didn't reach your goals? We keep training until you do — at zero extra cost." },
                { icon: "💰", title: "Satisfaction Promise", body: "Not happy after session 1? Full refund, no questions asked." },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-xl bg-[#064E3B]/5 border border-[#064E3B]/10">
                  <div className="text-2xl mb-3">{item.icon}</div>
                  <div className="font-archivo font-bold text-[#064E3B] text-sm mb-1.5">{item.title}</div>
                  <p className="font-inter text-gray-400 text-xs leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>

            <a
              href="#enroll"
              className="inline-block bg-[#064E3B] text-white px-10 py-4 rounded-lg font-archivo font-bold text-base hover:bg-[#047857] transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Start Risk-Free Today
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
