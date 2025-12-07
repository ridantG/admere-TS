export default function Hero() {
  return (
    <section className="relative w-full bg-[var(--color-light-bg)] px-6 md:px-10 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-white px-4 py-1 rounded-full shadow-[var(--shadow-soft)]">
            🎵 Free Online Music Contest Platform
          </span>

          <h1 className="mt-6 text-[44px] font-extrabold leading-tight text-primary">
            Join India’s #1 <br />
            Free Online Contest Platform
          </h1>

          <p className="mt-6 text-[44px] font-extrabold leading-tight text-dark">
            No Entry Fee, Just Perform
          </p>

          <p className="mt-6 text-muted max-w-xl leading-relaxed">
            Admere is a free, gamified contest platform for singers,
            musicians and producers across India. Record from your phone,
            collect coins, get votes and climb real-time leaderboards —
            without paying to enter.
          </p>

          <button className="mt-8 bg-secondary text-white px-8 py-4 rounded-full font-semibold shadow-[var(--shadow-soft)]">
            Join a Free Contest Now →
          </button>

          <div className="mt-8 flex items-center gap-4">
            <span className="text-primary text-2xl font-bold">4.1</span>
            <span className="text-yellow-400">★★★★★</span>
            <span className="text-muted text-sm">17,289 reviews</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative flex justify-center items-center">
          <div className="absolute -top-16 -right-16 h-40 w-80 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-12 h-40 w-64 bg-secondary/20 rounded-full blur-3xl"></div>

          <img
            src="/src/assets/hero-singer.png"
            alt="Singer"
            className="relative z-10 h-[20px] md:h-[500px]  -mr-24 object-contain"
          />
        </div>

      </div>
    </section>
  );
}
