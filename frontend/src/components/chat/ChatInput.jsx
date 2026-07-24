import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [question, setQuestion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question.trim()) return;

    onSend(question);

    setQuestion("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 mt-6"
    >
      <input
        type="text"
        placeholder="Ask anything about your uploaded documents..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="flex-1 bg-slate-800 text-white rounded-xl px-5 py-4 outline-none"
      />

      <button
        className="bg-indigo-600 px-8 rounded-xl text-white font-semibold hover:bg-indigo-700"
      >
        Send
      </button>
    </form>
  );
}