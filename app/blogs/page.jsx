"use client";
import React, { useEffect, useState } from "react";

export default function Blogs() {
  const blogs = [
    {
      author: "Ayesha Khan",
      dateTime: "2025-08-10T09:30:00Z",
      title: "Top 10 Hidden Gems in Tripora",
      content:
        "Tripora is full of unexplored destinations. From quiet waterfalls to offbeat mountain trails, discover places that most tourists miss...",
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      tags: ["Tripora", "Hidden Gems", "Travel", "Nature"],
      likes: 154,
    },
    {
      author: "Daniel Roberts",
      dateTime: "2025-08-11T14:10:00Z",
      title: "A Foodie’s Guide to Tripora",
      content:
        "Tripora’s local cuisine is a blend of spices, freshness, and tradition. Here’s a guide to the must-try dishes and where to find them...",
      imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      tags: ["Food", "Culture", "Tripora", "Travel"],
      likes: 96,
    },
    {
      author: "Fatima Ali",
      dateTime: "2025-08-12T11:00:00Z",
      title: "Best Trekking Routes in Tripora",
      content:
        "Adventure seekers will love Tripora’s trekking trails. From beginner-friendly hikes to advanced mountain treks, there’s something for everyone...",
      imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      tags: ["Adventure", "Trekking", "Tripora", "Outdoors"],
      likes: 121,
    },
    {
      author: "James Lee",
      dateTime: "2025-08-13T17:25:00Z",
      title: "Luxury Resorts vs Budget Stays in Tripora",
      content:
        "Should you go for a luxury experience or keep it budget-friendly? Let’s compare resorts, guesthouses, and homestays in Tripora...",
      imageUrl: "https://images.unsplash.com/photo-1501117716987-c8e1ecb2103c",
      tags: ["Accommodation", "Luxury", "Budget", "Tripora"],
      likes: 88,
    },
    {
      author: "Maria Gomez",
      dateTime: "2025-08-14T19:40:00Z",
      title: "Tripora’s Cultural Festivals You Can’t Miss",
      content:
        "From vibrant dances to local music, Tripora’s festivals bring life to its streets. Here are the top cultural events worth attending...",
      imageUrl: "https://images.unsplash.com/photo-1524492449090-0fc9c38e6a85",
      tags: ["Festivals", "Culture", "Tripora", "Events"],
      likes: 132,
    },
    {
      author: "Ahmed Raza",
      dateTime: "2025-08-15T08:15:00Z",
      title: "Traveling Tripora on a Budget",
      content:
        "Backpacking through Tripora is easier than you think. Here are cost-saving tips for transportation, food, and stays without compromising fun...",
      imageUrl: "https://images.unsplash.com/photo-1502920917128-1aa500764b8a",
      tags: ["Budget Travel", "Tripora", "Tips", "Backpacking"],
      likes: 147,
    },
    {
      author: "Sophia Brown",
      dateTime: "2025-08-16T10:50:00Z",
      title: "Wildlife Adventures in Tripora",
      content:
        "Tripora’s national parks and sanctuaries are home to exotic animals and birds. A perfect guide for wildlife lovers and photographers...",
      imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      tags: ["Wildlife", "Photography", "Tripora", "Nature"],
      likes: 101,
    },
    {
      author: "Imran Qureshi",
      dateTime: "2025-08-17T13:00:00Z",
      title: "A 7-Day Itinerary for First-Time Visitors",
      content:
        "If it’s your first time in Tripora, here’s a complete 7-day itinerary covering sightseeing, food, and cultural experiences...",
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      tags: ["Tripora", "Itinerary", "Travel Guide"],
      likes: 176,
    },
    {
      author: "Emily Davis",
      dateTime: "2025-08-18T15:45:00Z",
      title: "The Best Waterfalls of Tripora",
      content:
        "Tripora is home to stunning waterfalls tucked away in lush forests. This blog highlights the most beautiful ones and how to reach them...",
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      tags: ["Waterfalls", "Tripora", "Nature", "Adventure"],
      likes: 112,
    },
    {
      author: "Omar Hassan",
      dateTime: "2025-08-19T09:20:00Z",
      title: "Solo Traveling in Tripora – Is It Safe?",
      content:
        "Traveling solo in Tripora can be life-changing. This blog discusses safety tips, places to stay, and how to connect with other travelers...",
      imageUrl: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
      tags: ["Solo Travel", "Safety", "Tripora", "Tips"],
      likes: 89,
    },
  ];

  const [searchVal, setSearchVal] = useState("");
  const [filteredBlogs, setFilteredBlogs] = useState(blogs);

  useEffect(() => {
    setFilteredBlogs(
      blogs.filter((blog) => {
        return blog.title.toLowerCase().includes(searchVal.toLowerCase());
      })
    );
  }, [searchVal]);

  return (
    <div className="p-8 flex flex-col items-center gap-16">
      <div className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-12 px-6 rounded-2xl shadow-lg text-center">
        <h1 className="text-3xl md:text-4xl font-bold">
          Explore <span className="text-yellow-300">Blogs</span>
        </h1>
        <p className="mt-2 text-lg opacity-90">
          Read and Explore the latest blogs from Tripora.
        </p>
        <input
          type="search"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="p-3 mt-6 text-white w-full md:w-1/2 border border-purple-300 rounded-lg outline-none"
          placeholder="🔍 Search blogs"
        />
      </div>

      <div className="blogs flex flex-wrap gap-10 items-center justify-center">
        {filteredBlogs.map((blog, index) => (
          <div
            key={index}
            className="w-[320px] bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition duration-300"
          >
            <img
              src={blog.imageUrl}
              className="h-[180px] w-full object-cover"
              alt={blog.title}
            />
            <div className="p-4 text-left">
              <span className="block my-2 font-thin text-gray-500 text-sm">
                By {blog.author} • {new Date(blog.dateTime).toDateString()}
              </span>
              <div className="px-3 py-1 bg-purple-100 text-purple-700 mt-3 font-medium w-fit rounded-full text-sm">
                ❤️ {blog.likes}
              </div>
              <h2 className="my-2 font-semibold text-lg text-purple-700 hover:underline cursor-pointer">
                {blog.title}
              </h2>
              <p className="text-gray-600 line-clamp-3">{blog.content}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 font-normal rounded-full px-2 py-1 text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-purple-600 hover:underline cursor-pointer">
                Read More →
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
