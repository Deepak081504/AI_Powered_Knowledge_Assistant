import { Bell, Search } from "lucide-react";

export default function Navbar() {

  return (

    <header className="h-20 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">

      <div>

        <h2 className="text-3xl font-bold text-white">
          Dashboard
        </h2>

      </div>

      <div className="flex items-center gap-6">

        <div className="relative">

          <Search
            className="absolute left-4 top-3.5 text-gray-400"
            size={18}
          />

          <input
            placeholder="Search..."
            className="bg-slate-800 text-white rounded-xl py-3 pl-11 pr-4 w-72 outline-none"
          />

        </div>

        <button className="relative">

          <Bell
            className="text-white"
            size={24}
          />

          <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-500 text-xs flex items-center justify-center">

            3

          </span>

        </button>

        <img
          src="https://ui-avatars.com/api/?name=User&background=6366F1&color=fff"
          alt="avatar"
          className="h-12 w-12 rounded-full"
        />

      </div>

    </header>

  );

}