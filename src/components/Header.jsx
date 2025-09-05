import { useState } from "react";
import { Bell } from "lucide-react"; // npm install lucide-react

export default function Header() {
  const [open, setOpen] = useState(false);

  // Mock user activity data
  const activities = [
    { id: 1, text: "Completed Project A", time: "2h ago" },
    { id: 2, text: "New Task assigned", time: "5h ago" },
    { id: 3, text: "Updated Profile Info", time: "1d ago" },
  ];

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl sm:text-2xl font-bold text-white">
        Freelance Dashboard
      </h1>

      <div className="flex items-center space-x-6">
        {/* 🔔 Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="text-white hover:text-gray-200 relative"
          >
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white rounded-full px-1">
              {activities.length}
            </span>
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-3 w-64 bg-white rounded-lg shadow-lg border border-gray-100 z-50">
              <div className="p-3 border-b text-sm font-semibold text-gray-700">
                Recent Activities
              </div>
              <ul className="divide-y divide-gray-100">
                {activities.map((item) => (
                  <li key={item.id} className="p-3 text-sm text-gray-600">
                    <p>{item.text}</p>
                    <span className="text-xs text-gray-400">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Log Out Button */}
        <button className="bg-white text-blue-700 font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-100 transition">
          Log Out
        </button>
      </div>
    </header>
  );
}
