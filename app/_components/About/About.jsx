export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative p-8 sm:py-20 bg-gradient-to-b from-purple-50 via-white to-purple-50 flex justify-center"
    >
      <div className="max-w-4xl flex flex-col items-center text-center gap-8">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-700 bg-purple-100/70 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-600" /> About Us
        </span>

        <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-purple-900">
          Crafting unforgettable journeys -{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-fuchsia-600">
            Tripora
          </span>
        </h2>

        <p className="text-base sm:text-lg text-purple-800/80 max-w-2xl">
          We are a passionate team of travel makers dedicated to turning your
          dream getaways into reality. From city skylines to quiet lakesides, we
          curate immersive experiences that blend comfort, culture, and a touch
          of adventure.
        </p>

        <ul className="space-y-3 text-purple-900/90">
          {[
            "Tailored itineraries for every traveler",
            "Local guides and handpicked stays",
            "24/7 support with transparent pricing",
          ].map((text) => (
            <li key={text} className="flex items-center gap-3 justify-center">
              <svg
                className="w-5 h-5 flex-shrink-0 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {text}
            </li>
          ))}
        </ul>

        <div className="flex justify-center">
          <a
            href="#packages"
            className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-300/40 hover:shadow-purple-400/50 transition"
          >
            Explore Packages
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
          {[
            "10k+ Travelers",
            "4.9⭐ Reviews",
            "50+ Destinations",
            "100% Local",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-purple-100 bg-white/70 px-4 py-3 text-center text-sm text-purple-900/80"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
