const steps = [
  {
    title: "Create Your Free Profile",
    desc: "Add your name, city and genre — this becomes your digital stage.",
    color: "bg-purple-600",
    icon: "👤",
  },
  {
    title: "Join Free Contests",
    desc: "Pick a contest, upload video or share link of your performance, and start collecting coins and votes.",
    color: "bg-secondary",
    icon: "🏆",
  },
  {
    title: "Grow & Get Discovered",
    desc: "Build your portfolio, win prizes, and get noticed by industry leaders and recruiters.",
    color: "bg-blue-600",
    icon: "⭐",
  },
];

export default function SimpleProcess() {
  return (
    <section className="w-full bg-[var(--color-light-bg)] py-28">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-xs text-primary font-semibold text-center mb-2">
          Simple Process
        </p>

        <h2 className="text-3xl font-extrabold text-center mb-16">
          Your Journey <span className="text-red-500">Starts Here</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">

          {steps.map((step, i) => (
            <div
              key={i}
              className="relative bg-white rounded-2xl p-8 shadow-[var(--shadow-soft)]"
            >
              <div
                className={`w-11 h-11 rounded-xl ${step.color} flex items-center justify-center mb-6`}
              >
                <span className="text-white">{step.icon}</span>
              </div>

              <h3 className="font-bold mb-3">
                {step.title}
              </h3>

              <p className="text-sm text-muted leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
