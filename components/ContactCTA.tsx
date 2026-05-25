export default function ContactCTA() {
  return (
    <section id="contact" className="py-24" style={{ backgroundColor: "#1B435D" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: "#D6953B" }}
            >
              Contact Us
            </p>
            <h2
              className="text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-montserrat)", letterSpacing: "-1.5px" }}
            >
              Have a plumbing problem? We can help.
            </h2>
            <p className="text-white/60 text-base mb-8">
              Reach out to our expert plumbers anytime for prompt, professional assistance.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="tel:6479365569"
                className="flex items-center gap-4 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#D6953B" }}
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.5 11.5 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.5 11.5 0 00.57 3.6 1 1 0 01-.25 1.01l-2.2 2.18z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-widest">Urgent Call</p>
                  <p className="text-white font-semibold text-lg group-hover:text-[#D6953B] transition-colors">
                    647-936-5569
                  </p>
                </div>
              </a>

              <a
                href="mailto:royalplumbing@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#ffffff15" }}
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-widest">Email Us</p>
                  <p className="text-white font-semibold group-hover:text-[#D6953B] transition-colors">
                    royalplumbing@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#ffffff15" }}
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-widest">Address</p>
                  <p className="text-white font-semibold">
                    438 Gibraltar Dr. Mississauga, ON L5T 2N8
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — CTA card */}
          <div
            className="rounded-3xl p-10"
            style={{ backgroundColor: "#ffffff10", border: "1px solid #ffffff20" }}
          >
            <h3
              className="text-2xl font-bold text-white mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Make an Appointment
            </h3>
            <p className="text-white/60 text-sm mb-8">
              We&apos;ll arrive within 1 hour. Available for emergencies.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="tel:6479365569"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-full font-semibold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: "#D6953B" }}
              >
                Call Now — 647-936-5569
              </a>
              <a
                href="mailto:royalplumbing@gmail.com"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-full font-semibold transition-all"
                style={{ border: "2px solid #ffffff40", color: "#fff" }}
              >
                Send an Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
