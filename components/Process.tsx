const steps = [
  {
    step: "01",
    title: "Make Appointment",
    description:
      "Contact us to schedule a service at your convenience. Choose your preferred time through our easy booking system or by phone.",
  },
  {
    step: "02",
    title: "We Arrive Within 1 Hr",
    description:
      "Our team ensures prompt arrival within 1 hour of your scheduled appointment, prepared to handle your plumbing needs.",
  },
  {
    step: "03",
    title: "Solve Your Problem",
    description:
      "Once on-site, we swiftly diagnose and resolve your plumbing issues, delivering effective solutions and ensuring your satisfaction.",
  },
];

export default function Process() {
  return (
    <section className="py-24" style={{ backgroundColor: "#1B435D" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: "#D6953B" }}
          >
            Our Process
          </p>
          <h2
            className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)", letterSpacing: "-1.5px" }}
          >
            We Get The Job Done
          </h2>
          <p className="text-white/60 text-base max-w-xl mx-auto">
            Efficiently and discreetly — from first call to final fix.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div
            className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px"
            style={{ backgroundColor: "#D6953B30" }}
          />

          {steps.map((step) => (
            <div key={step.step} className="relative text-center">
              {/* Step number circle */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10"
                style={{ backgroundColor: "#D6953B", border: "4px solid #1B435D" }}
              >
                <span
                  className="text-white font-bold text-lg"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {step.step}
                </span>
              </div>

              <h3
                className="text-xl font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {step.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="tel:6479365569"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:opacity-90"
            style={{ backgroundColor: "#D6953B", color: "#fff" }}
          >
            Book Your Appointment Now
          </a>
        </div>
      </div>
    </section>
  );
}
