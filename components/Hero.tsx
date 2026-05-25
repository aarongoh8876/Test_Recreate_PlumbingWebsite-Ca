import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Royal Canadian Plumbing"
        fill
        style={{ objectFit: "cover", objectPosition: "center" }}
        priority
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "#000000", opacity: 0.55 }}
      />

      {/* Subtle pattern on top of overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div>
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-8"
            style={{ backgroundColor: "#D6953B20", color: "#D6953B", border: "1px solid #D6953B50" }}
          >
            Serving Mississauga & All of Canada
          </div>

          <h1
            className="text-5xl md:text-6xl font-bold text-white leading-tight mb-2"
            style={{ fontFamily: "var(--font-montserrat)", letterSpacing: "-2px" }}
          >
            We&apos;re The
          </h1>
          <h1
            className="text-5xl md:text-6xl font-bold leading-tight mb-6"
            style={{ fontFamily: "var(--font-montserrat)", letterSpacing: "-2px", color: "#D6953B" }}
          >
            Fastest, Neatest
          </h1>
          <h2
            className="text-2xl md:text-3xl font-semibold text-white/90 mb-8"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            On-Site Plumbing Service
          </h2>

          {/* Value props */}
          <div className="flex flex-col gap-3 mb-10">
            {[
              "We arrive within 1 hour",
              "Residential & Commercial",
              "Satisfaction Guaranteed",
              "Fair & Transparent Pricing",
            ].map((prop) => (
              <div key={prop} className="flex items-center gap-3">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#D6953B" }}
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-white/90 text-sm font-medium">{prop}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:6479365569"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5"
              style={{ backgroundColor: "#D6953B" }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.5 11.5 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.5 11.5 0 00.57 3.6 1 1 0 01-.25 1.01l-2.2 2.18z" />
              </svg>
              Call 647-936-5569
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:-translate-y-0.5"
              style={{ border: "2px solid #fff", color: "#fff" }}
            >
              Our Services
            </a>
          </div>
        </div>

        {/* Right — stat cards */}
        <div className="hidden md:grid grid-cols-2 gap-4">
          {[
            { number: "500+", label: "Successful Projects" },
            { number: "1 Hr", label: "Guaranteed Arrival" },
            { number: "100%", label: "Satisfaction Rate" },
            { number: "24/7", label: "Emergency Service" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-6 text-center"
              style={{ backgroundColor: "#ffffff10", border: "1px solid #ffffff20", backdropFilter: "blur(4px)" }}
            >
              <p
                className="text-4xl font-bold mb-1"
                style={{ color: "#D6953B", fontFamily: "var(--font-montserrat)" }}
              >
                {stat.number}
              </p>
              <p className="text-white/70 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 60 720 0 0 40L0 60Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
