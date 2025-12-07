const stats = [
  { value: "50+", label: "Online Contests Hosted" },
  { value: "27000+", label: "Entries Submitted" },
  { value: "22000+", label: "Artists from across India" },
  { value: "₹50L+", label: "worth of Prizes Distributed" },
];

export default function Stats() {
  return (
    <section className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      {stats.map((s, i) => (
        <div key={i}>
          <h3 className="text-3xl font-extrabold text-primary">
            {s.value}
          </h3>
          <p className="text-muted text-sm mt-1">
            {s.label}
          </p>
        </div>
      ))}
    </section>
  );
}
