import { Search, Clock3, Bot, User } from "lucide-react";
import { useState } from "react";

export default function History() {
  const [search, setSearch] = useState("");

  const conversations = [
    {
      id: 1,
      question: "What is the leave policy?",
      answer: "Employees are eligible for annual leave based on company policy.",
      date: "24 Jul 2026",
      time: "09:30 AM",
    },
    {
      id: 2,
      question: "Summarize Project Documentation",
      answer: "The uploaded project focuses on AI Powered Knowledge Assistant.",
      date: "24 Jul 2026",
      time: "10:15 AM",
    },
    {
      id: 3,
      question: "Explain HR Guidelines",
      answer: "HR guidelines define attendance, conduct and employee benefits.",
      date: "23 Jul 2026",
      time: "05:40 PM",
    },
    {
      id: 4,
      question: "Generate Document Summary",
      answer: "The document contains workflow, company policies and procedures.",
      date: "22 Jul 2026",
      time: "02:20 PM",
    },
  ];

  const filtered = conversations.filter((item) =>
    item.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Conversation History
        </h1>

        <p className="text-gray-400 mt-2">
          View all previous AI conversations
        </p>

      </div>

      {/* Search */}

      <div className="relative">

        <Search
          size={20}
          className="absolute left-4 top-4 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search conversation..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-14 bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-4 text-white outline-none"
        />

      </div>

      {/* History */}

      <div className="space-y-5">

        {filtered.map((chat) => (

          <div
            key={chat.id}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
          >

            {/* User */}

            <div className="flex gap-4">

              <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center">

                <User className="text-white" />

              </div>

              <div className="flex-1">

                <h3 className="text-white font-semibold">
                  {chat.question}
                </h3>

                <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">

                  <span>{chat.date}</span>

                  <span className="flex items-center gap-1">

                    <Clock3 size={14} />

                    {chat.time}

                  </span>

                </div>

              </div>

            </div>

            {/* AI */}

            <div className="flex gap-4 mt-6">

              <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">

                <Bot className="text-white" />

              </div>

              <div className="bg-slate-800 rounded-2xl p-5 flex-1">

                <p className="text-gray-300">
                  {chat.answer}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}