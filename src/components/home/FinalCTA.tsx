export default function FinalCTA() {
  return (
    <section className="w-full py-28 bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Icon */}
        <div className="text-3xl mb-6">✦</div>

        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
          Ready to Join Your First <br />
          Free Online Music Contest?
        </h2>

        <p className="text-sm md:text-base text-white/80 max-w-2xl mx-auto mb-10">
          Join singers, musicians and producers across India in transparent,
          no-entry-fee online music contests — and connect with mentors when
          you're ready to level up.
        </p>

        <button className="px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 transition font-semibold text-sm shadow-lg">
          Join Free Contests →
        </button>
      </div>
    </section>
  );
}
