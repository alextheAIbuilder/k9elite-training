export default function Footer() {
  return (
    <footer className="bg-[#022c22] text-white/60">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#D2B48C] flex items-center justify-center text-[#064E3B] font-black font-archivo text-lg">
                K9
              </div>
              <div>
                <div className="text-white font-black font-archivo text-lg leading-none">K9 ELITE</div>
                <div className="text-[#D2B48C] text-xs font-inter tracking-widest uppercase">Training Academy</div>
              </div>
            </div>
            <p className="font-inter text-sm leading-relaxed mb-6 max-w-xs">
              Austin&apos;s premier dog training academy. Science-based, results-guaranteed
              training for dogs of all ages and breeds.
            </p>
            <div className="flex gap-3">
              {["Facebook", "Instagram", "YouTube", "TikTok"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#064E3B] transition-colors text-xs font-inter font-semibold"
                  aria-label={s}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-archivo font-bold text-sm tracking-widest uppercase mb-4">
              Programs
            </h4>
            <ul className="space-y-2.5">
              {["Obedience Training", "Puppy Academy", "Aggression Rehab", "Protection Training", "Agility Courses", "Service Dog Training"].map((p) => (
                <li key={p}>
                  <a href="#programs" className="font-inter text-sm hover:text-[#D2B48C] transition-colors">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-archivo font-bold text-sm tracking-widest uppercase mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 font-inter text-sm">
                <span className="text-[#D2B48C] mt-0.5">📍</span>
                <span>1420 Training Lane<br />Austin, TX 78701</span>
              </li>
              <li className="flex items-center gap-2.5 font-inter text-sm">
                <span className="text-[#D2B48C]">📞</span>
                <span>(512) 555-0198</span>
              </li>
              <li className="flex items-center gap-2.5 font-inter text-sm">
                <span className="text-[#D2B48C]">✉️</span>
                <span>info@k9elite.com</span>
              </li>
              <li className="flex items-start gap-2.5 font-inter text-sm">
                <span className="text-[#D2B48C] mt-0.5">🕐</span>
                <span>Mon–Sat: 7am–7pm<br />Sun: 9am–4pm</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-inter text-xs">
            © {new Date().getFullYear()} K9 Elite Training Academy. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((l) => (
              <a key={l} href="#" className="font-inter text-xs hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
