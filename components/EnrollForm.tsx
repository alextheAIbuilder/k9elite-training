"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function EnrollForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dogName: "",
    dogBreed: "",
    dogAge: "",
    program: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-lg px-4 py-3 font-inter text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B] transition-colors";

  return (
    <section id="enroll" className="py-24 bg-[#064E3B] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#D2B48C]/10 blur-2xl" />
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 text-[18rem] font-black font-archivo text-white leading-none select-none">
          🐾
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#D2B48C]/20 border border-[#D2B48C]/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#D2B48C] font-inter text-sm font-semibold tracking-widest uppercase">
              Enrollment
            </span>
          </div>
          <h2 className="font-archivo font-black text-4xl md:text-5xl text-white mb-4">
            Ready to Transform
            <br />
            <span className="text-[#D2B48C]">Your Dog?</span>
          </h2>
          <p className="font-inter text-white/60 text-lg max-w-xl mx-auto">
            Fill out the form and a certified trainer will contact you within 24 hours to
            discuss the perfect program for your dog.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          {submitted ? (
            <div className="text-center py-10">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="font-archivo font-black text-2xl text-[#064E3B] mb-3">
                Enrollment Request Received!
              </h3>
              <p className="font-inter text-gray-500 text-base max-w-sm mx-auto">
                A certified K9 Elite trainer will reach out within 24 hours to schedule
                your free consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Owner Info */}
              <div>
                <h3 className="font-archivo font-bold text-[#064E3B] text-sm tracking-widest uppercase mb-4">
                  Your Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-inter text-xs text-gray-400 mb-1.5 tracking-wide uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Smith"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-xs text-gray-400 mb-1.5 tracking-wide uppercase">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="jane@email.com"
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-inter text-xs text-gray-400 mb-1.5 tracking-wide uppercase">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="(555) 000-0000"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Dog Info */}
              <div>
                <h3 className="font-archivo font-bold text-[#064E3B] text-sm tracking-widest uppercase mb-4">
                  Your Dog
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-inter text-xs text-gray-400 mb-1.5 tracking-wide uppercase">
                      Dog&apos;s Name *
                    </label>
                    <input
                      type="text"
                      name="dogName"
                      value={form.dogName}
                      onChange={handleChange}
                      required
                      placeholder="Buddy"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-xs text-gray-400 mb-1.5 tracking-wide uppercase">
                      Breed *
                    </label>
                    <input
                      type="text"
                      name="dogBreed"
                      value={form.dogBreed}
                      onChange={handleChange}
                      required
                      placeholder="German Shepherd"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-xs text-gray-400 mb-1.5 tracking-wide uppercase">
                      Age
                    </label>
                    <input
                      type="text"
                      name="dogAge"
                      value={form.dogAge}
                      onChange={handleChange}
                      placeholder="2 years"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Program */}
              <div>
                <label className="block font-inter text-xs text-gray-400 mb-1.5 tracking-wide uppercase">
                  Interested Program *
                </label>
                <select
                  name="program"
                  value={form.program}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select a program...</option>
                  <option value="obedience">Obedience Training</option>
                  <option value="puppy">Puppy Academy</option>
                  <option value="aggression">Aggression Rehab</option>
                  <option value="protection">Protection Training</option>
                  <option value="agility">Agility Courses</option>
                  <option value="service">Service Dog Training</option>
                  <option value="unsure">Not sure — help me choose</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block font-inter text-xs text-gray-400 mb-1.5 tracking-wide uppercase">
                  Tell us about your dog & goals
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe any behaviors you're dealing with, training history, your goals..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#064E3B] text-white px-10 py-4 rounded-lg font-archivo font-bold text-base hover:bg-[#047857] transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  Submit Enrollment Request →
                </button>
                <p className="font-inter text-gray-400 text-xs text-center">
                  Free consultation. No obligation. We respond within 24 hours.
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
