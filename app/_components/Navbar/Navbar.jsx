"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { RiMenu3Fill } from "react-icons/ri";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-all ${
          scrolled ? "backdrop-blur-md bg-black/40 shadow-md" : "bg-transparent"
        }`}
      >
        <div className="h-20 px-6 flex items-center justify-between max-w-7xl mx-auto">
          <h2 className="text-xl font-bold cursor-pointer text-white tracking-tight">
            <Link href="/">Tripora</Link>
          </h2>

          <ul className="hidden md:flex gap-6 text-white font-medium">
            {[
              ["About Us", "#about"],
              ["Places", "#places"],
              ["Packages", "#packages"],
              ["Blogs", "/blogs"],
              ["Gallery", "#gallery"],
              ["Contact Us", "#contact"],
            ].map(([label, href]) => (
              <li
                key={label}
                className="hover:text-purple-300 transition-colors duration-200"
              >
                <Link href={href}>{label}</Link>
              </li>
            ))}
            <li>
              <Link
                href="#booking"
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-xl hover:opacity-90 transition"
              >
                Booking
              </Link>
            </li>
          </ul>
          <button
            className="cursor-pointer flex md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <RiMenu3Fill className="text-white" size={28} />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden fixed top-[80px] right-4 w-[220px] p-6 rounded-xl bg-gradient-to-br from-white/80 to-white/50 backdrop-blur-md shadow-lg animate-fadeIn z-40">
          <ul className="flex flex-col items-end gap-4 text-gray-800 font-medium">
            {[
              ["About Us", "#about"],
              ["Places", "#places"],
              ["Packages", "#packages"],
              ["Blogs", "/blogs"],
              ["Gallery", "#gallery"],
              ["Contact Us", "#contact"],
            ].map(([label, href]) => (
              <li
                key={label}
                className="border-b border-gray-300/40 pb-1 w-full text-right"
              >
                <Link href={href} className="hover:text-purple-600">
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-2 w-full text-center">
              <Link
                href="#booking"
                className="inline-block w-full px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md hover:opacity-90"
              >
                Booking
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
