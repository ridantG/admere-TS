export default function ContactLead() {
  return (
    <section className="w-full bg-[#f6f7f8] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl bg-white p-10 shadow-sm">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name*
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-400"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Contact Number*
              </label>
              <input
                type="text"
                placeholder="Enter your contact number"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email*
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-400"
              />
            </div>
          </div>

          {/* Button */}
          <div className="mt-8 text-center">
            <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 px-10 py-3 text-sm font-semibold text-white shadow-md hover:opacity-90">
              Submit →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
