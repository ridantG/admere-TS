export default function Footer() {
  return (
    <footer className="w-full bg-[#f6f7f8] pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2 font-bold">
              <span className="text-lg">ADMERE</span>
            </div>
            <p className="text-sm text-gray-600">
              Admere is a music-tech platform that turns contests, mentorship and
              data into a serious growth engine for artists and the people who
              back them.
            </p>
            <p className="mt-4 text-sm text-gray-500">
              Built in India. Designed for the world.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4 font-semibold text-gray-800">Product</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Contests</li>
              <li>Mentors</li>
              <li>How Admere Works</li>
              <li>Pricing</li>
              <li>For Labels and Brands</li>
            </ul>
          </div>

          {/* Who it’s for */}
          <div>
            <h4 className="mb-4 font-semibold text-gray-800">Who we’re for</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Artists & Creators</li>
              <li>Mentors & Industry Experts</li>
              <li>Colleges & Universities</li>
              <li className="text-gray-400">Admere OS (coming soon)</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 font-semibold text-gray-800">Support</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Help Center</li>
              <li>Contact & Support</li>
              <li>Report an Issue</li>
              <li>Creator Community</li>
              <li>Partner with Us</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          <p>© 2017–2026 Admere. All rights reserved.</p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <span>Terms of Use</span>
            <span>Community Guidelines</span>
            <span>Privacy Policy</span>
            <span>Refund & Payout Policy</span>
            <span>Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
