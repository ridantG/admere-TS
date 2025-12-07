import { useState } from "react";

const faqs = [
  {
    q: "How is judging unbiased?",
    a: "Judging is done blindly without revealing participant identity. Scores are broken down across multiple parameters and averaged across judges."
  },
  {
    q: "What does it cost?",
    a: "Most contests are completely free to enter. Premium contests and mentorship programs are optional."
  },
  {
    q: "How do payouts work?",
    a: "Winners receive direct cash payouts or rewards via verified payment methods within the stated timeline."
  },
];

export default function FAQs() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="w-full py-32 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-semibold mb-12">FAQs</h2>

        <div className="space-y-6 text-left">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="border-b border-black/10 pb-4 cursor-pointer"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium">
                  {item.q}
                </p>
                <span className="text-xl text-muted">
                  {open === i ? "−" : "+"}
                </span>
              </div>

              {open === i && (
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>

        <button className="mt-10 px-6 py-2 rounded-full border border-red-400 text-red-500 text-sm font-medium hover:bg-red-50 transition">
          Read More
        </button>
      </div>
    </section>
  );
}
