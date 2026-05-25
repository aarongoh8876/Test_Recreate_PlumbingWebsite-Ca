const reasons = [
  {
    title: "Experienced Professionals",
    description: "Skilled plumbers with extensive experience delivering reliable, high-quality service every time.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    title: "Prompt & Reliable",
    description: "We arrive within 1 hour, offering fast and efficient plumbing solutions with no delays.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Quality Workmanship",
    description: "Top-quality materials and techniques ensure durable, high-standard plumbing results that last.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "Satisfaction Guarantee",
    description: "Clear communication, fair pricing, and a commitment to your complete satisfaction — always.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: "#D6953B" }}
            >
              Why Choose Us
            </p>
            <h2
              className="text-4xl font-bold mb-6"
              style={{ color: "#1B435D", fontFamily: "var(--font-montserrat)", letterSpacing: "-1.5px" }}
            >
              Plumbing. Fixing problems one call at a time.
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: "#595959" }}>
              Choose Royal Canadian Plumbing for expert plumbers, prompt service within 1 hour, top-quality workmanship, and a strong commitment to customer satisfaction.
            </p>
            <a
              href="tel:6479365569"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: "#1B435D" }}
            >
              Get a Free Quote
            </a>
          </div>

          {/* Right — reasons */}
          <div className="grid gap-6">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="flex gap-5 p-6 rounded-2xl group hover:shadow-md transition-all"
                style={{ border: "1px solid #e5e7eb" }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#1B435D10", color: "#1B435D" }}
                >
                  {reason.icon}
                </div>
                <div>
                  <h3
                    className="font-bold mb-1"
                    style={{ color: "#1B435D", fontFamily: "var(--font-montserrat)" }}
                  >
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#595959" }}>
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
