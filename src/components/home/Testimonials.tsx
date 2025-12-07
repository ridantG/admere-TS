const testimonials = [
  {
    text:
      "This was the first contest where I could see my scoring break-up. I knew exactly why I placed where I did and what to fix before my next performance.",
    name: "Ananya Malhotra",
    role: "College Singer · Delhi",
  },
  {
    text:
      "Most places just say 'nice voice'. Here I got precise feedback on pitch, breathing, and phrasing. It felt like a real masterclass.",
    name: "Rohit Iyer",
    role: "Vocalist · Mumbai",
  },
  {
    text:
      "The judges didn't sugarcoat anything. My notes, timing and dynamics finally made sense after the review.",
    name: "Sara Khan",
    role: "Independent Singer · Lucknow",
  },
  {
    text:
      "Even from Berlin, this platform helped me stay rooted in Indian music while learning professional discipline.",
    name: "Pranav Sharma",
    role: "Singer-Songwriter · Berlin",
  },
  {
    text:
      "I finally understood the difference between delivery and expression. That clarity alone was worth it.",
    name: "Ritik Das",
    role: "Rapper · Guwahati",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-[var(--color-light-bg)] py-28">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-xs text-primary font-semibold mb-2">
          Success Stories
        </p>

        <h2 className="text-3xl font-extrabold mb-12">
          Loved by <span className="text-red-500">Talents</span>
        </h2>

        {/* Horizontal Scroll */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">

          {testimonials.map((t, i) => (
            <div
              key={i}
              className="min-w-[320px] md:min-w-[420px] bg-white rounded-2xl p-6 border border-black/5 shadow-[var(--shadow-soft)] snap-start"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4 text-yellow-400 text-sm">
                ★★★★★
              </div>

              <p className="text-sm text-muted leading-relaxed mb-6">
                “{t.text}”
              </p>

              <div>
                <p className="font-semibold text-sm">
                  {t.name}
                </p>
                <p className="text-xs text-muted">
                  {t.role}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
