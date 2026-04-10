import { NavLink } from "react-router-dom"

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: "📊" },
  { name: "AI Chat", path: "/ai-chat", icon: "🤖" },
  { name: "Expenses", path: "/expenses", icon: "💸" },
  { name: "Budgets", path: "/budgets", icon: "📁" },
  { name: "Reports", path: "/reports", icon: "📈" },
]

export default function Sidebar(){
  return(
    <div className="w-64 bg-linear-to-b from-gray-900 to-black p-6 flex flex-col border-r border-gray-800">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-400 mb-10 tracking-wide">
        FinAI
      </h1>

      {/* Nav */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item, i) => (
          <NavLink
            key={i}
            to={item.path}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 
              ${
                isActive
                  ? "bg-blue-600/20 text-blue-400 shadow-lg shadow-blue-500/10"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`
            }
          >
            {/* Icon */}
            <span
              className="
                text-xl 
                transition-transform duration-300 
                group-hover:scale-110 
                group-hover:rotate-6
              "
            >
              {item.icon}
            </span>

            {/* Text */}
            <span className="font-medium tracking-wide">
              {item.name}
            </span>

            {/* Active indicator bar */}
            <span
              className="
                ml-auto w-1 h-6 rounded-full 
                bg-blue-500 
                opacity-0 
                group-hover:opacity-50
              "
            />
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-10 text-xs text-gray-500 text-center">
        AI Finance Manager v1.0
      </div>
    </div>
  )
}
