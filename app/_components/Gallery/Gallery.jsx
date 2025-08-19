import Image from "next/image";

const places = [
  { id: 1, name: "Mountain Escape", img: "/place1.jpg" },
  { id: 2, name: "Sunny Beach", img: "/place2.jpg" },
  { id: 3, name: "Historic City", img: "/place3.jpg" },
  { id: 4, name: "Forest Trails", img: "/place4.jpg" },
  { id: 5, name: "Desert Adventure", img: "/place5.jpg" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative p-8 sm:py-20 bg-gradient-to-b from-purple-50 via-white to-purple-50"
    >
      <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center gap-8">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-700 bg-purple-100/70 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-600" /> Gallery
        </span>

        <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-purple-900">
          Explore{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-fuchsia-600">
            Destinations
          </span>
        </h2>

        <p className="text-base sm:text-lg text-purple-800/80 max-w-2xl mx-auto">
          Discover stunning locations around the world, handpicked for your next
          adventure.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full mt-8">
          {places.map((place) => (
            <div
              key={place.id}
              className="relative group rounded-2xl overflow-hidden shadow-lg bg-white/80 backdrop-blur-md border border-purple-100 hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <Image
                src={place.img}
                alt={place.name}
                width={500}
                height={300}
                className="object-cover w-full h-64 transform group-hover:scale-110 transition duration-500"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <p className="text-white text-lg font-semibold drop-shadow-lg">
                  {place.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
