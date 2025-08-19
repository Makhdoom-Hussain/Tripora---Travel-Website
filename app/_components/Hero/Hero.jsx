import React from "react";
import Navbar from "../Navbar/Navbar";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col">
      <div className="absolute inset-0">
        <div className="w-full h-full bg-[url('/background1.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />
      </div>

      <Navbar />

      <div className="relative flex flex-1 items-center justify-center px-6">
        <div className="max-w-4xl text-center flex flex-col items-center gap-6">
          <h1 className="text-4xl mt-24 sm:text-5xl md:text-6xl font-extrabold leading-tight text-white drop-shadow-lg">
            Discover the World,{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-fuchsia-500">
              Your Way!
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
            Explore the beauty of the world by traveling to iconic destinations
            and hidden gems with us. Tailored journeys designed just for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <a
              href="#packages"
              className="inline-flex items-center justify-center rounded-2xl px-7 py-3 text-sm md:text-base font-semibold text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-400/40 hover:shadow-purple-500/60 hover:scale-105 transition"
            >
              Explore Now →
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-2xl px-7 py-3 text-sm md:text-base font-semibold text-purple-100 border border-purple-400/40 hover:bg-purple-100/10 hover:scale-105 transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
