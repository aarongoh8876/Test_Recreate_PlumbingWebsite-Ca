import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left — real photo */}
        <div className="relative">
          <div className="relative rounded-3xl h-96 w-full overflow-hidden">
            <Image
              src="/images/about-bg.jpg"
              alt="Royal Canadian Plumbing team at work"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
            <div
              className="absolute inset-0 rounded-3xl"
              style={{ background: "linear-gradient(to top, #1B435Dcc, transparent 60%)" }}
            />
          </div>

          {/* Floating card */}
          <div
            className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl"
            style={{ border: "1px solid #e5e7eb" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#D6953B20" }}
              >
                <svg className="w-5 h-5" fill="none" stroke="#D6953B" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: "#1B435D" }}>We Arrive</p>
                <p className="text-lg font-bold" style={{ color: "#D6953B", fontFamily: "var(--font-montserrat)" }}>Within 1 Hour</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right — text */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D6953B" }}>
            Introducing
          </p>
          <h2
            className="text-4xl font-bold mb-6"
            style={{ color: "#1B435D", fontFamily: "var(--font-montserrat)", letterSpacing: "-1.5px" }}
          >
            Royal Canadian Plumbing
          </h2>
          <p className="text-base leading-relaxed mb-6" style={{ color: "#595959" }}>
            At Royal Canadian Plumbing, we provide expert plumbing services for residential, commercial, and custom projects. Our team is dedicated to delivering reliable solutions with top-quality workmanship, ensuring customer satisfaction across Canada.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-8">
            {["Custom house", "Subdivision", "Commercial", "High rise"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#D6953B" }} />
                <span className="text-sm font-medium" style={{ color: "#1B435D" }}>{item}</span>
              </div>
            ))}
          </div>

          <a
            href="tel:6479365569"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:opacity-90"
            style={{ backgroundColor: "#D6953B" }}
          >
            Contact Us Today
          </a>
        </div>
      </div>
    </section>
  );
}
