import { useEffect, useState } from "react";
import {
  Search,
  Bot,
  User,
  Clock,
  Trash2,
} from "lucide-react";
import api from "../../services/api";
import Loader from "../common/Loader";

export default function ChatHistory() {
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredHistory(history);
    } else {
      setFilteredHistory(
        history.filter(
          (item) =>
            item.question
              ?.toLowerCase()
              .includes(search.toLowerCase()) ||
            item.answer
              ?.toLowerCase()
              .includes(search.toLowerCase())
        )
      );
    }
  }, [search, history]);

  const fetchHistory = async () => {
    try {
      const response = await api.get("/chat/history");

      setHistory(response.data);
      setFilteredHistory(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteConversation = async (id) => {
    if (!window.confirm("Delete this conversation?")) return;

    try {
      await api.delete(`/chat/history/${id}`);

      fetchHistory();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <Loader text="Loading Chat History..." />;
  }

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-white">
          Chat History
        </h1>

        <p className="text-gray-400 mt-2">
          View all previous AI conversations
        </p>

      </div>

      {/* Search */}

      <div className="relative">

        <Search
          className="absolute left-4 top-4 text-gray-400"
          size={20}
        />

        <input
          type="text"
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-14 bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-4 text-white outline-none focus:border-indigo-500"
        />

      </div>

      {/* History */}

      <div className="space-y-6">

        {filteredHistory.length === 0 ? (

          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-12 text-center">

            <Bot
              size={60}
              className="mx-auto text-gray-600"
            />

            <h2 className="text-2xl text-white mt-6">
              No Conversations Found
            </h2>

          </div>

        ) : (

          filteredHistory.map((chat) => (

            <div
              key={chat.id}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
            >

              {/* User */}

              <div className="flex gap-4">

                <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center">

                  <User
                    size={20}
                    className="text-white"
                  />

                </div>

                <div className="flex-1">

                  <h3 className="text-white font-semibold">
                    {chat.question}
                  </h3>

                  <div className="flex items-center gap-4 mt-2 text-gray-400 text-sm">

                    <Clock size={15} />

                    {new Date(
                      chat.created_at
                    ).toLocaleString()}

                  </div>

                </div>

              </div>

              {/* AI */}

              <div className="flex gap-4 mt-6">

                <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">

                  <Bot
                    size={20}
                    className="text-white"
                  />

                </div>

                <div className="flex-1 bg-slate-800 rounded-2xl p-5">

                  <p className="text-gray-300">
                    {chat.answer}
                  </p>

                </div>

              </div>

              {/* Delete */}

              <div className="flex justify-end mt-5">

                <button
                  onClick={() =>
                    deleteConversation(chat.id)
                  }
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 transition text-white"
                >

                  <Trash2 size={18} />

                  Delete

                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}