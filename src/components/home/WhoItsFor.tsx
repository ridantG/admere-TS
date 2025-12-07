import singersIcon from "../../assets/highlight.png";
import producersIcon from "../../assets/highlight1.png";
import labelsIcon from "../../assets/highlight2.png";
import mentorsIcon from "../../assets/highlight3.png";

const data = [
  {
    title: "Singers",
    description:
      "Join free online singing contests, get votes, and showcase your voice.",
    icon: singersIcon,
    bg: "bg-purple-100",
  },
  {
    title: "Producers",
    description:
      "Upload beats, remixes, and original tracks into themed contests.",
    icon: producersIcon,
    bg: "bg-pink-100",
  },
  {
    title: "Labels & Organisers",
    description:
      "Run your own branded online contests using Admere’s platform.",
    icon: labelsIcon,
    bg: "bg-orange-100",
  },
  {
    title: "Mentors & Experts",
    description:
      "Host challenges, give feedback, and mentor serious artists.",
    icon: mentorsIcon,
    bg: "bg-blue-100",
  },
];

export default function WhoItsFor() {
  return (
    <section className="w-full bg-[#f7f7f8] py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="mb-12 text-3xl font-semibold text-gray-900">
          Who Admere Is For
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {data.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${item.bg}`}
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-10 w-25 object-contain"
                />
              </div>

              <h3 className="mb-7 font-semibold text-gray-900">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
