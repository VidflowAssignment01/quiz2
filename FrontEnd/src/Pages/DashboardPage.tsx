import { useState } from "react";
import VideoCard from "@/components/PageComponents/Video-Card";

const videos = [
  {
    thumbnail: "/Node.js_logo.svg.png",
    duration: "12:14",
    title: "Master React JS — Complete Beginner to Pro Course",
    channel: "Farhan Dev",
    views: "152K views",
    timeAgo: "2 months ago",
    verified: true,
  },
  {
    thumbnail: "/figma.png",
    duration: "9:27",
    title: "Minimal UI Design with Figma — Aesthetic Dashboard Tutorial",
    channel: "Zaina Studio",
    views: "231K views",
    timeAgo: "1 month ago",
    verified: true,
  },
  {
    thumbnail: "/oop.png",
    duration: "18:05",
    title: "C++ OOP Project: Build an ATM System Step-by-Step",
    channel: "Nayab Codes",
    views: "98K views",
    timeAgo: "3 weeks ago",
    verified: true,
  },
  {
    thumbnail: "/cleancode.png",
    duration: "6:41",
    title: "The Secret to Writing Clean JavaScript Code",
    channel: "Farhan Dev",
    views: "403K views",
    timeAgo: "5 months ago",
    verified: true,
  },
  {
    thumbnail: "/portfolio.jpg",
    duration: "10:22",
    title: "Portfolio Website Design — Minimal Aesthetic UI in React",
    channel: "Zaina Studio",
    views: "512K views",
    timeAgo: "2 weeks ago",
    verified: true,
  },
  {
    thumbnail: "/python.jpg",
    duration: "15:48",
    title: "Learn Python in 2025 — Full Course for Beginners",
    channel: "Nayab Codes",
    views: "850K views",
    timeAgo: "6 months ago",
    verified: true,
  },
];

export default function Dashboard() {
  const [user] = useState({
    name: "John Doe",
    profilePic: "/profile.jpg",
    lastLogin: "2 days ago",
  });

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-neutral-800">
      {/* Sidebar */}
      <aside className="w-64 bg-neutral-900 text-white shadow-lg">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
          <ul>
            <li className="mb-4">
              <a href="/dashboard" className="hover:text-orange-500">Overview</a>
            </li>
            <li className="mb-4">
              <a href="/profile" className="hover:text-orange-500">Profile</a>
            </li>
            <li className="mb-4">
              <a href="/settings" className="hover:text-orange-500">Settings</a>
            </li>
            <li className="mb-4">
              <a href="/notifications" className="hover:text-orange-500">Notifications</a>
            </li>
            <li className="mb-4">
              <a href="/messages" className="hover:text-orange-500">Messages</a>
            </li>
          </ul>
        </div>
      </aside>

      {/* Main content area */}
      <main className="flex-1 p-8">
        {/* Top Navigation Bar */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <img src={user.profilePic} alt="Profile" className="w-12 h-12 rounded-full" />
            <h1 className="text-4xl font-semibold text-gray-900 dark:text-gray-100">
              Welcome, {user.name}
            </h1>
          </div>
          <div className="flex space-x-4">
            <input
              type="text"
              className="p-2 border rounded-lg"
              placeholder="Search..."
            />
            <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
              Search
            </button>
          </div>
        </div>

        {/* Overview Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-medium text-gray-800 dark:text-gray-100">Total Views</h3>
              <p className="text-2xl font-bold text-orange-500">3M</p>
            </div>
            <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-medium text-gray-800 dark:text-gray-100">Subscribers</h3>
              <p className="text-2xl font-bold text-orange-500">1.2K</p>
            </div>
            <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-medium text-gray-800 dark:text-gray-100">New Videos</h3>
              <p className="text-2xl font-bold text-orange-500">5</p>
            </div>
            <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-medium text-gray-800 dark:text-gray-100">Comments</h3>
              <p className="text-2xl font-bold text-orange-500">325</p>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Recent Activity</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {videos.map((video, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm border border-gray-100 dark:border-neutral-800"
              >
                <VideoCard {...video} />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
