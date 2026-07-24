import { Search, Bell, UserCircle } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-20 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">

      <div className="relative w-96">

        <Search
          className="absolute left-4 top-3.5 text-gray-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-slate-800 text-white rounded-xl py-3 pl-11 pr-4 outline-none border border-slate-700 focus:border-indigo-500"
        />

      </div>

      <div className="flex items-center gap-5">

        <button className="relative">

          <Bell className="text-gray-300" />

          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>

        </button>

        <div className="flex items-center gap-3">

          <UserCircle
            size={36}
            className="text-indigo-400"
          />

          <div>

            <p className="text-white font-medium">
              User
            </p>

            <p className="text-gray-400 text-sm">
              AI Assistant
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}