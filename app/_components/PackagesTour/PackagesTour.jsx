import React from "react";

export default function PackagesTour() {
  const packages = [
    {
      title: "Burj Khalifa Tour + Dinner",
      desc: "Experience breathtaking views from the world’s tallest tower, followed by a luxurious dinner under the Dubai skyline.",
      img: "burj khalifa.jpg",
      oldPrice: "PKR 5,00,000/-",
      newPrice: "PKR 3,49,000/-",
    },
    {
      title: "Great Wall of China Tour",
      desc: "Walk along the legendary Great Wall, marvel at its ancient architecture, and embrace the history that shaped a civilization.",
      img: "great wall of china.jpg",
      oldPrice: "PKR 5,00,000/-",
      newPrice: "PKR 3,49,000/-",
    },
    {
      title: "Green Lake Tour + 1 Night Stay",
      desc: "Discover the serene beauty of Green Lake, surrounded by lush landscapes and crystal-clear waters perfect for relaxation.",
      img: "place1.jpg",
      oldPrice: "PKR 5,00,000/-",
      newPrice: "PKR 3,49,000/-",
    },
  ];

  return (
    <section
      id="packages"
      className="relative p-8 sm:py-20 bg-gradient-to-b from-purple-50 via-white to-purple-50 flex justify-center"
    >
      <div className="max-w-7xl flex flex-col items-center text-center gap-16">
        {/* Heading */}
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-700 bg-purple-100/70 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-600" /> Packages
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-purple-900">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-fuchsia-600">
              Trips
            </span>{" "}
            Packages
          </h2>
          <p className="mt-3 text-purple-800/80">
            Browse your trip from the popular places around the world.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.title}
              className="rounded-2xl border border-purple-100 bg-white/70 shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col overflow-hidden"
            >
              <img
                src={pkg.img}
                alt={pkg.title}
                className="h-52 w-full object-cover"
              />
              <div className="p-6 flex flex-col flex-1 text-left">
                <h3 className="text-xl font-bold text-purple-700">
                  {pkg.title}
                </h3>
                <p className="mt-3 text-purple-800/80 text-sm leading-relaxed">
                  {pkg.desc}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Services", "Kitchen", "Hotel Stay"].map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4">
                  <p className="text-sm font-semibold text-red-500 line-through">
                    {pkg.oldPrice}
                  </p>
                  <p className="text-lg font-bold bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                    {pkg.newPrice}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href="#book"
                    className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-300/40 hover:shadow-purple-400/50 transition"
                  >
                    Book Tour Now →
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
