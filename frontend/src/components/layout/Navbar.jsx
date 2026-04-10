import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();

  const [open, setOpen] = useState(false);
  const [aiMode, setAiMode] = useState(true);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ✅ Navigate helper (prevents event bugs)
  const goToProfile = () => {
    setOpen(false); // close dropdown first
    navigate("/profile");
  };

  return (
    <div className="h-16 bg-gradient-to-r from-gray-900 to-black border-b border-gray-800 flex items-center justify-between px-6">
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <h2 className="font-semibold text-lg text-white tracking-wide">
          AI Finance Manager
        </h2>

        <span
          className={`text-xs px-3 py-1 rounded-full font-medium transition
          ${
            aiMode
              ? "bg-blue-600/20 text-blue-400"
              : "bg-gray-700 text-gray-300"
          }`}
        >
          {aiMode ? "AI Mode ON 🤖" : "AI Mode OFF"}
        </span>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6">
        {/* AI Toggle */}
        <button
          onClick={() => setAiMode(!aiMode)}
          className="text-gray-400 hover:text-blue-400 transition text-sm"
        >
          🤖 AI
        </button>

        {/* Notification */}
        <div className="relative group cursor-pointer">
          <span className="text-xl text-gray-400 hover:text-white transition">
            🔔
          </span>

          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />

          <div className="absolute right-0 mt-2 w-40 bg-gray-900 border border-gray-800 rounded-lg p-2 text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition">
            No new notifications
          </div>
        </div>

        {/* PROFILE */}
        <div ref={dropdownRef} className="relative">
          {/* Avatar */}
          <div
            onClick={() => setOpen((prev) => !prev)}
            className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold cursor-pointer shadow-lg hover:scale-105 transition"
          >
            U
          </div>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-3 w-52 bg-gray-900 border border-gray-800 rounded-xl shadow-xl overflow-hidden">
              {/* User Header */}
              <div
                onClick={goToProfile}
                className="px-4 py-3 border-b border-gray-800 cursor-pointer hover:bg-gray-800 transition"
              >
                <p className="text-sm font-semibold text-white">User</p>
                <p className="text-xs text-gray-400">user@finai.com</p>
              </div>

              {/* Menu */}
              <div className="flex flex-col text-sm">
                <button
                  onClick={goToProfile}
                  className="px-4 py-3 text-left text-gray-300 hover:bg-gray-800 hover:text-white transition"
                >
                  👤 Profile
                </button>

                <button className="px-4 py-3 text-left text-gray-300 hover:bg-gray-800 hover:text-white transition">
                  ⚙ Settings
                </button>

                <button
                  onClick={logout}
                  className="px-4 py-3 text-left text-red-400 hover:bg-red-500/10 transition"
                >
                  🚪 Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
