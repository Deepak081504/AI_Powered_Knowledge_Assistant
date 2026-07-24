import { Bot } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-4 animate-pulse">

      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">

        <Bot className="text-white" size={22} />

      </div>

      <div className="bg-slate-800 rounded-2xl px-6 py-4">

        <div className="flex gap-2">

          <span className="w-3 h-3 rounded-full bg-gray-400 animate-bounce"></span>

          <span
            className="w-3 h-3 rounded-full bg-gray-400 animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></span>

          <span
            className="w-3 h-3 rounded-full bg-gray-400 animate-bounce"
            style={{ animationDelay: "0.4s" }}
          ></span>

        </div>

      </div>

    </div>
  );
}