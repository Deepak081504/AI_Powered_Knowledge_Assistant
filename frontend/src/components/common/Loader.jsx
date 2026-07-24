import { Bot } from "lucide-react";

export default function Loader({
  text = "Loading...",
  fullScreen = true,
}) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950">

        <div className="text-center">

          {/* Logo */}

          <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center animate-pulse">

            <Bot
              size={40}
              className="text-white"
            />

          </div>

          {/* Spinner */}

          <div className="mt-8 flex justify-center">

            <div className="w-12 h-12 border-4 border-slate-700 border-t-indigo-500 rounded-full animate-spin"></div>

          </div>

          {/* Text */}

          <h2 className="mt-6 text-2xl font-semibold text-white">
            {text}
          </h2>

          <p className="mt-2 text-gray-400">
            Please wait while we process your request...
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-10">

      <div className="w-10 h-10 border-4 border-slate-700 border-t-indigo-500 rounded-full animate-spin"></div>

      <p className="mt-4 text-gray-400">
        {text}
      </p>

    </div>
  );
}