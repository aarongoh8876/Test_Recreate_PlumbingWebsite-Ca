import Image from "next/image";

const services = [
  {
    title: "General Plumbing",
    description: "Expert custom house plumbing solutions, offering tailored installations, repairs, and maintenance for unique residential projects.",
    image: "/images/service-general.jpg",
  },
  {
    title: "Subdivision",
    description: "Expert plumbing services for subdivisions, ensuring efficient installations, inspections, and maintenance across large-scale residential developments.",
    image: "/images/service-subdivision.jpg",
  },
  {
    title: "Commercial",
    description: "Reliable plumbing solutions for commercial spaces, including installations, repairs, and maintenance ensuring seamless operations.",
    image: "/images/service-commercial.jpg",
  },
  {
    title: "High Rise",
    description: "Comprehensive plumbing services for high-rise buildings, offering installations, maintenance, and emergency repairs.",
    image: "/images/service-highrise.jpg",
  },
  {
    title: "Water Heater Installation",
    description: "Professional water heater installation services, providing energy-efficient solutions for residential and commercial properties.",
    image: "/images/service-waterheater.jpg",
  },
  {
    title: "Drain Cleaning & Repairs",
    description: "Professional drain cleaning and repair services to remove clogs, prevent backups, and ensure efficient drainage systems.",
    image: "/images/service-drain.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#D6953B" }}>
            What We Offer
          </p>
          <h2
            className="text-4xl font-bold mb-4"
            style={{ color: "#1B435D", fontFamily: "var(--font-montserrat)", letterSpacing: "-1.5px" }}
          >
            Our Services
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#595959" }}>
            From residential installations to commercial projects and emergency repairs — quality and reliability in every job.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 hover:shadow-lg"
              style={{ border: "1px solid #e5e7eb" }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, #1B435D80, transparent)" }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="text-lg font-bold mb-2 group-hover:text-[#D6953B] transition-colors"
                  style={{ color: "#1B435D", fontFamily: "var(--font-montserrat)" }}
                >
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#595959" }}>
                  {service.description}
                </p>

                <div className="mt-4 flex items-center gap-1 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#D6953B" }}>
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="tel:6479365569"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:opacity-90"
            style={{ backgroundColor: "#1B435D" }}
          >
            Book a Service Call
          </a>
        </div>
      </div>
    </section>
  );
}
