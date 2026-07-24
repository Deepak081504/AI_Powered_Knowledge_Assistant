import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  BarChart3,
  User,
  Settings,
  LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {

  const { logout } = useAuth();

  const menus = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard"
    },
    {
      title: "Documents",
      icon: <FileText size={20} />,
      path: "/documents"
    },
    {
      title: "AI Chat",
      icon: <MessageSquare size={20} />,
      path: "/chat"
    },
    {
      title: "Analytics",
      icon: <BarChart3 size={20} />,
      path: "/analytics"
    },
    {
      title: "Profile",
      icon: <User size={20} />,
      path: "/profile"
    },
    {
      title: "Settings",
      icon: <Settings size={20} />,
      path: "/settings"
    }
  ];

  return (

    <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">

      <div className="p-8">

        <h1 className="text-2xl font-bold text-white">
          AI Assistant
        </h1>

        <p className="text-gray-400 text-sm mt-1">
          Knowledge Platform
        </p>

      </div>

      <nav className="flex-1 px-4">

        {menus.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-4 rounded-xl mb-3 transition-all
              ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-gray-300 hover:bg-slate-800"
              }`
            }
          >

            {item.icon}

            {item.title}

          </NavLink>

        ))}

      </nav>

      <div className="p-5">

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold"
        >

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </aside>

  );

}