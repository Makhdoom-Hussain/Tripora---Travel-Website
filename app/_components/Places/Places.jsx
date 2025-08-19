import React from "react";

export default function Places() {
  const placesData = [
    {
      place: "Santorini, Greece",
      desc: "Famous for its whitewashed houses and blue-domed churches. Breathtaking sunsets over the Aegean Sea. Perfect for a romantic getaway.",
      img: "/place1.jpg",
    },
    {
      place: "Kyoto, Japan",
      desc: "Ancient temples and traditional tea houses await you. Cherry blossoms paint the city in spring. A blend of culture, history, and nature.",
      img: "/place2.jpg",
    },
    {
      place: "Machu Picchu, Peru",
      desc: "An ancient Incan city high in the Andes Mountains. A wonder of the world and a hiker’s dream. Mystical landscapes and historic ruins.",
      img: "/place3.jpg",
    },
    {
      place: "Cappadocia, Turkey",
      desc: "Unique rock formations and fairy chimneys. Hot air balloon rides with magical sunrise views. A true adventure in nature’s artwork.",
      img: "/place4.jpg",
    },
    {
      place: "Venice, Italy",
      desc: "A floating city of canals and gondolas. Charming bridges and Renaissance architecture. Romantic vibes in every corner of the city.",
      img: "/place5.jpg",
    },
  ];

  return (
    <section
      id="places"
      className="relative p-8 sm:py-20 bg-gradient-to-b from-purple-50 via-white to-purple-50 flex justify-center"
    >
      <div className="max-w-7xl flex flex-col items-center text-center gap-16">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-700 bg-purple-100/70 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-600" /> Places
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-purple-900">
            Popular{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-fuchsia-600">
              Destinations
            </span>
          </h2>
          <p className="mt-3 text-purple-800/80">
            Explore the most loved destinations around the world.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {placesData.map((item, index) => (
            <div
              key={index}
              className="relative rounded-2xl border border-purple-100 bg-white/70 shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col overflow-hidden"
            >
              <div className="absolute top-3 right-3">
                <span className="bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                  Popular
                </span>
              </div>

              <img
                src={item.img}
                alt={item.place}
                className="h-48 w-full object-cover"
              />

              <div className="p-5 flex flex-col flex-1 text-left">
                <h3 className="text-lg font-bold text-purple-700">
                  {item.place}
                </h3>
                <p className="mt-2 text-sm text-purple-800/80 leading-relaxed">
                  {item.desc}
                </p>

                <div className="mt-4 flex justify-center">
                  <a
                    href="#read"
                    className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-300/40 hover:shadow-purple-400/50 transition"
                  >
                    Read More →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
