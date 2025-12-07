const contests = [
  {
    coins: "Earn 500 Coins",
    title: "One-Take Classical",
    highlight: "1 minute Challenge",
    genre: "Classical & Semi-Classical",
    time: "Entry closes in 24hrs",
    primary: true,
  },
  {
    coins: "Earn 200 Coins",
    title: "Cover Challenge",
    highlight: "KK Special",
    genre: "Bollywood",
    time: "Entry closes in 72hrs",
  },
  {
    coins: "Earn 100 Coins",
    title: "90s Bollywood Nostalgia",
    highlight: "Bollywood Chorus",
    genre: "90s Bollywood",
    time: "Entry closes in 7 days",
  },
];

export default function FeaturedContests() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-28">

      {/* LIVE BADGE */}
      <div className="flex justify-center mb-3">
        <span className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
          ● LIVE NOW
        </span>
      </div>

      <h2 className="text-3xl font-extrabold text-center mb-14">
        <span className="text-primary">Featured</span>{" "}
        <span className="text-red-500">Contests</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {contests.map((c, i) => (
          <div
            key={i}
            className={`rounded-2xl p-8 border ${
              c.primary
                ? "bg-white shadow-[var(--shadow-soft)] border-transparent"
                : "bg-[var(--color-card)]"
            }`}
          >
            <span className="inline-block text-xs font-semibold bg-primary text-white px-3 py-1 rounded-full mb-4">
              {c.coins}
            </span>

            <h3 className="font-semibold">
              {c.title}
            </h3>

            <h4 className="text-lg font-bold text-primary mb-1">
              {c.highlight}
            </h4>

            <p className="text-sm text-muted mb-6">
              Genre: {c.genre}
            </p>

            <p className="text-xs text-muted flex items-center gap-1 mb-4">
              ⏱ Free Entry · {c.time}
            </p>

            <button
              className={`w-full py-3 rounded-xl font-semibold text-sm ${
                c.primary
                  ? "bg-secondary text-white"
                  : "border border-primary text-primary"
              }`}
            >
              Join for FREE
            </button>
          </div>
        ))}

      </div>
    </section>
  );
}
