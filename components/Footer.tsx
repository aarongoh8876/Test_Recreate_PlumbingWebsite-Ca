import Image from "next/image";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#030C10" }}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.webp"
                alt="Royal Canadian Plumbing"
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <p className="text-white font-bold" style={{ fontFamily: "var(--font-montserrat)" }}>
                  Royal Canadian
                </p>
                <p className="text-xs" style={{ color: "#D6953B" }}>Plumbing Services</p>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Expert residential and commercial plumbing services ensuring quality, reliability, and customer satisfaction across Canada.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-white text-sm font-semibold mb-4" style={{ fontFamily: "var(--font-montserrat)" }}>
              Quick Links
            </p>
            <ul className="flex flex-col gap-2">
              {["Home", "About Us", "Services", "Contact Us"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-white text-sm font-semibold mb-4" style={{ fontFamily: "var(--font-montserrat)" }}>
              Services
            </p>
            <ul className="flex flex-col gap-2">
              {["New Construction", "Custom House", "Subdivision", "Commercial", "High Rise"].map((s) => (
                <li key={s}>
                  <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid #ffffff10" }}
        >
          <p className="text-white/30 text-xs">
            © 2025 Royal Canadian Plumbing. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            438 Gibraltar Dr. Mississauga, ON L5T 2N8
          </p>
        </div>
      </div>
    </footer>
  );
}
