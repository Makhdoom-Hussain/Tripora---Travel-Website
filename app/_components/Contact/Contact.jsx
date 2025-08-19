"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 bg-gradient-to-b from-purple-50 via-white to-purple-50"
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-700 bg-purple-100/70 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-600" /> Contact
            Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold leading-tight text-purple-900">
            Get in Touch
          </h2>
          <p className="mt-4 text-base sm:text-lg text-purple-800/80">
            Have questions or need a custom tour? Send us a message and our team
            will respond promptly.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-purple-100 p-8 space-y-6"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-purple-900"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-2 block w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-3 text-purple-900 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="Enter Your full name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-purple-900"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-2 block w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-3 text-purple-900 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="Enter Email Address"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-purple-900"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="mt-2 block w-full rounded-xl border border-purple-200 bg-purple-50/40 px-4 py-3 text-purple-900 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full inline-flex justify-center rounded-2xl px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-lg shadow-purple-300/40 hover:shadow-purple-400/50 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
