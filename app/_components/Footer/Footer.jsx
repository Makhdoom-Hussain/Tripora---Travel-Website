import React from "react";

export default function Footer() {
  return (
    <footer className="bg-purple-700 text-white py-10 mt-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-2xl font-bold tracking-wide">Tripora</h3>
          <p className="mt-3 text-sm text-purple-100 leading-relaxed">
            Discover the world’s most beautiful places with us. Your journey
            begins here.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-purple-100">
            <li>
              <a
                href="#about"
                className="hover:text-white transition-colors duration-150"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                className="hover:text-white transition-colors duration-150"
              >
                Gallery
              </a>
            </li>
            <li>
              <a
                href="#packages"
                className="hover:text-white transition-colors duration-150"
              >
                Tour Packages
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-white transition-colors duration-150"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3">Get in Touch</h4>
          <p className="text-purple-100 text-sm">info@tripora.com</p>
          <p className="text-purple-100 text-sm">+123 456 7890</p>
          <p className="text-purple-100 text-sm">Islamabad, Pakistan</p>
        </div>
      </div>

      <div className="mt-10 border-t border-purple-500 pt-5 text-center text-sm text-purple-200">
        © {new Date().getFullYear()} Tripora. All Rights Reserved.
      </div>
    </footer>
  );
}
