import { useEffect, useState } from "react";
import { Bot, User, Clock } from "lucide-react";
import api from "../../services/api";
import Loader from "../common/Loader";

export default function RecentChats() {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      const response = await api.get("/chat/history");

      // Latest 5 Chats
      setChats(response.data.slice(0, 5));
    } catch (error) {
      console.error("Error fetching chats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Loader
        fullScreen={false}
        text="Loading Recent Chats..."
      />
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Recent AI Chats
          </h2>

          <p className="text-gray-400 mt-1">
            Latest conversations with AI
          </p>

        </div>

        <span className="text-indigo-400 font-medium">
          {chats.length} Chats
        </span>

      </div>

      {chats.length === 0 ? (

        <div className="text-center py-10 text-gray-500">
          No Conversations Found
        </div>

      ) : (

        <div className="space-y-5">

          {chats.map((chat) => (

            <div
              key={chat.id}
              className="bg-slate-800 rounded-2xl p-5 hover:bg-slate-700 transition"
            >

              {/* Question */}

              <div className="flex gap-4">

                <div className="w-11 h-11 rounded-full bg-indigo-600 flex items-center justify-center">

                  <User
                    size={18}
                    className="text-white"
                  />

                </div>

                <div className="flex-1">

                  <h3 className="text-white font-semibold">
                    {chat.question}
                  </h3>

                  <div className="flex items-center gap-2 text-gray-400 text-sm mt-2">

                    <Clock size={14} />

                    {chat.created_at
                      ? new Date(chat.created_at).toLocaleString()
                      : "-"}

                  </div>

                </div>

              </div>

              {/* Answer */}

              <div className="flex gap-4 mt-5">

                <div className="w-11 h-11 rounded-full bg-purple-600 flex items-center justify-center">

                  <Bot
                    size={18}
                    className="text-white"
                  />

                </div>

                <div className="bg-slate-900 rounded-xl p-4 flex-1">

                  <p className="text-gray-300 line-clamp-3">
                    {chat.answer}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}