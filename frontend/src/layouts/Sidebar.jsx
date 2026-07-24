import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  FileText,
  MessageSquare,
  BarChart3,
  History,
  LogOut,
  Bot,
} from "lucide-react";

export default function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Upload Documents",
      path: "/documents/upload",
      icon: <Upload size={20} />,
    },
    {
      name: "My Documents",
      path: "/documents",
      icon: <FileText size={20} />,
    },
    {
      name: "AI Chat",
      path: "/chat",
      icon: <MessageSquare size={20} />,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: <BarChart3 size={20} />,
    },
    {
      name: "History",
      path: "/history",
      icon: <History size={20} />,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <aside className="w-72 min-h-screen bg-slate-900 border-r border-slate-800 flex flex-col">

      {/* Logo */}

      <div className="flex items-center gap-3 px-6 py-8 border-b border-slate-800">

        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">

          <Bot className="text-white" size={28} />

        </div>

        <div>

          <h2 className="text-white font-bold text-lg">
            AI Assistant
          </h2>

          <p className="text-gray-400 text-sm">
            Knowledge System
          </p>

        </div>

      </div>

      {/* Menu */}

      <div className="flex-1 px-4 py-6">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-4 rounded-xl mb-3 transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "text-gray-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            {item.icon}

            <span className="font-medium">
              {item.name}
            </span>
          </NavLink>
        ))}

      </div>

      {/* Logout */}

      <div className="p-5 border-t border-slate-800">

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-red-600 hover:bg-red-700 transition text-white font-semibold"
        >
          <LogOut size={20} />

          Logout
        </button>

      </div>

    </aside>
  );
}