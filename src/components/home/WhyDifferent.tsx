import {
  CheckCircle,
  BookOpen,
  TrendingUp,
  Coins,
  Gift,
} from "lucide-react";

export default function WhyDifferent() {
  return (
    <section className="w-full bg-[#f7f7f8] py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <h2 className="mb-12 text-center text-3xl font-semibold">
          Why Admere Is <span className="text-orange-500">Different</span>
        </h2>

        {/* GRID */}
        <div className="grid gap-6 lg:grid-cols-2 lg:grid-rows-3">
          
          {/* LEFT – Fair Judging (top left, spans 2 rows) */}
          <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-purple-700 p-6 text-white shadow-sm lg:row-span-2">
            <h3 className="mb-4 text-lg font-semibold">
              Fair, Transparent Judging
            </h3>

            <p className="mb-4 text-sm opacity-90">
              Every performance in our online music contests is judged on clear
              musical criteria, not on followers or popularity. No paid boosts,
              no hidden algorithm—just honest, merit-based evaluation.
            </p>

            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4" />
                Verified judges with real industry and teaching experience
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4" />
                Scoring rules shared upfront before you submit your video
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4" />
                Public votes support results but don’t override expert judgment
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4" />
                Anti-fraud checks to keep rankings clean and trustworthy
              </li>
            </ul>
          </div>

          {/* RIGHT – Cash Prizes (row 1 right) */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <Gift className="mb-3 h-6 w-6 text-gray-500" />
            <h3 className="mb-2 font-semibold">
              Cash Prizes & Real Outcomes
            </h3>
            <p className="text-sm text-gray-600">
              Contests are free to enter, but the best performances unlock real
              value—cash rewards, digital certificates, and profile badges.
            </p>
          </div>

          {/* RIGHT – Coins (row 2 right) */}
          <div className="rounded-2xl bg-orange-500 p-6 text-white shadow-sm">
            <Coins className="mb-3 h-6 w-6" />
            <h3 className="mb-2 font-semibold">
              Coins, Votes & Leaderboards
            </h3>
            <p className="text-sm opacity-90">
              Every video you submit earns coins, badges, and ranking points.
              Live leaderboards show progress and help mentors spot talent.
            </p>
          </div>

          {/* LEFT – Feedback (row 3 left) */}
          <div className="rounded-2xl bg-[linear-gradient(135deg,#615FFF_0%,#9810FA_100%)] p-6 text-white shadow-sm">
            <TrendingUp className="mb-3 h-6 w-6" />
            <h3 className="mb-2 font-semibold">
              Feedback & Mentorship That Grows You
            </h3>
            <p className="text-sm opacity-90">
              Key contests include structured feedback, with options for 1:1
              or group mentorship so you always know how to improve.
            </p>
          </div>

          {/* RIGHT – Free to Enter (row 3 right, aligned perfectly) */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <BookOpen className="mb-3 h-6 w-6 text-gray-500" />
            <h3 className="mb-2 font-semibold">Always Free to Enter</h3>
            <p className="text-sm text-gray-600">
              No entry fees. One free profile lets you join multiple contests
              from anywhere in India using just your phone and internet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
