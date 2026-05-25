const reviews = [
  {
    name: "Troy Blundell",
    text: "Highly recommend! Matt was professional and friendly. Excellent quality of work and done in a timely manner. He will be my first call for any future needs.",
    rating: 5,
  },
  {
    name: "Richard Narine",
    text: "The team disconnected and discarded an old cement sink that was leaking and replaced it with a new one. They were professional and cleaned up as they worked. The price was very reasonable.",
    rating: 5,
  },
  {
    name: "Farmers Pantry Foods",
    text: "Great service, fast and reasonably priced. Matt was knowledgeable and explained everything to me simply. Will definitely use again.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4" fill="#D6953B" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: "#D6953B" }}
          >
            Customer Reviews
          </p>
          <h2
            className="text-4xl font-bold mb-4"
            style={{ color: "#1B435D", fontFamily: "var(--font-montserrat)", letterSpacing: "-1.5px" }}
          >
            What Our Customers Say
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#595959" }}>
            Exceptional service, prompt responses, skilled professionals — hear it from our customers.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-8 flex flex-col gap-5"
              style={{ border: "1px solid #e5e7eb" }}
            >
              <Stars count={review.rating} />
              <p className="text-sm leading-relaxed flex-1" style={{ color: "#595959" }}>
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid #e5e7eb" }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ backgroundColor: "#1B435D" }}
                >
                  {review.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "#1B435D", fontFamily: "var(--font-montserrat)" }}>
                    {review.name}
                  </p>
                  <p className="text-xs" style={{ color: "#D6953B" }}>Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
