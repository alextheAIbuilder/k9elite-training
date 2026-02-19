"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Jennifer & Mark R.",
    location: "Austin, TX",
    program: "Aggression Rehab",
    stars: 5,
    text: "We were honestly considering rehoming Titan because of his aggression. K9 Elite turned that around completely. David and his team were patient, professional, and incredibly effective. 8 weeks later, Titan is a completely different dog. Best money we've ever spent.",
    initials: "JR",
  },
  {
    name: "Carlos M.",
    location: "Round Rock, TX",
    program: "Puppy Academy",
    stars: 5,
    text: "We got our Lab puppy and were totally overwhelmed. Enrolled her in Puppy Academy and the transformation was stunning. Sarah is brilliant — she taught us as much as the dog. Luna is now the most well-behaved dog in the neighborhood.",
    initials: "CM",
  },
  {
    name: "Officer T. Blake",
    location: "Travis County K9 Unit",
    program: "Protection Training",
    stars: 5,
    text: "I've worked with multiple training facilities over 12 years in law enforcement. K9 Elite is in a different league. Their methodology is sound, their standards are high, and their results speak for themselves. I send all of my colleagues here.",
    initials: "TB",
  },
  {
    name: "Aisha & Doug W.",
    location: "Cedar Park, TX",
    program: "Service Dog Training",
    stars: 5,
    text: "Priya trained our daughter's psychiatric service dog and changed our family's life. Her expertise, compassion, and dedication were extraordinary. Our daughter has a level of independence we didn't think was possible. We are eternally grateful.",
    initials: "AW",
  },
  {
    name: "Rachel H.",
    location: "Georgetown, TX",
    program: "Agility",
    stars: 5,
    text: "Marcus is an incredible coach! Took my border collie from zero agility experience to placing 3rd at our first regional competition in 6 months. The course facility is top-notch and every session leaves us wanting more.",
    initials: "RH",
  },
  {
    name: "Tom & Lisa P.",
    location: "Pflugerville, TX",
    program: "Elite Package",
    stars: 5,
    text: "Worth every penny. We tried two other trainers before K9 Elite and saw minimal improvement. After 6 weeks here, Buster went from impossible to incredible. The home visit sessions were especially valuable. 10/10 recommend.",
    initials: "TP",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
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
              Client Reviews
            </span>
          </div>
          <h2 className="font-archivo font-black text-4xl md:text-5xl text-[#064E3B] mb-4">
            4.9★ Across 380+ Reviews
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-xl mx-auto">
            Our clients say it better than we ever could.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, j) => (
                  <span key={j} className="text-[#D2B48C] text-lg">★</span>
                ))}
              </div>

              {/* Program badge */}
              <span className="bg-[#064E3B]/8 text-[#064E3B] font-inter text-xs font-semibold px-2.5 py-1 rounded-full mb-4 inline-block">
                {review.program}
              </span>

              {/* Quote */}
              <p className="font-inter text-gray-600 text-sm leading-relaxed mb-6 italic">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#064E3B] flex items-center justify-center text-white font-archivo font-bold text-sm flex-shrink-0">
                  {review.initials}
                </div>
                <div>
                  <div className="font-archivo font-semibold text-gray-800 text-sm">{review.name}</div>
                  <div className="font-inter text-gray-400 text-xs">{review.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Platform badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-6 mt-12"
        >
          {[
            { platform: "Google", rating: "4.9", count: "218 reviews" },
            { platform: "Yelp", rating: "5.0", count: "94 reviews" },
            { platform: "Facebook", rating: "4.9", count: "67 reviews" },
          ].map((p) => (
            <div key={p.platform} className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-5 py-3">
              <div className="text-[#D2B48C] font-black font-archivo text-2xl">{p.rating}★</div>
              <div>
                <div className="font-archivo font-bold text-gray-800 text-sm">{p.platform}</div>
                <div className="font-inter text-gray-400 text-xs">{p.count}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
