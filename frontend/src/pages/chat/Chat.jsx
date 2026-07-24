import { useState } from "react";
import { Send, Bot, User } from "lucide-react";
import api from "../../services/api";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello 👋 I'm your AI Knowledge Assistant. Ask me anything about your uploaded documents.",
    },
  ]);

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await api.post("/chat/ask", {
        question: question,
      });

      const aiMessage = {
        sender: "ai",
        text: response.data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.log(err);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Unable to get response from AI.",
        },
      ]);
    }

    setQuestion("");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">

      {/* Header */}

      <div className="border-b border-slate-800 p-6">

        <h1 className="text-3xl font-bold text-white">
          AI Chat Assistant
        </h1>

        <p className="text-gray-400 mt-2">
          Ask questions about uploaded documents
        </p>

      </div>

      {/* Messages */}

      <div className="flex-1 overflow-y-auto p-8 space-y-6">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`flex ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`max-w-3xl rounded-2xl p-5 flex gap-4 ${
                msg.sender === "user"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800 text-white"
              }`}
            >

              <div>

                {msg.sender === "user" ? (
                  <User size={22} />
                ) : (
                  <Bot size={22} />
                )}

              </div>

              <div>{msg.text}</div>

            </div>

          </div>

        ))}

      </div>

      {/* Input */}

      <div className="border-t border-slate-800 p-6">

        <div className="flex gap-4">

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Ask anything..."
            className="flex-1 h-14 bg-slate-900 border border-slate-700 rounded-xl px-5 text-white outline-none"
          />

          <button
            onClick={sendMessage}
            disabled={loading}
            className="w-16 rounded-xl bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center"
          >

            <Send className="text-white" />

          </button>

        </div>

      </div>

    </div>
  );
}