import { useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import ChatWindow from "../../components/chat/ChatWindow";
import ChatInput from "../../components/chat/ChatInput";

import { askQuestion } from "../../services/chatService";

export default function AskQuestion() {
  const [messages, setMessages] = useState([]);

  const handleQuestion = async (question) => {
    try {
      const response = await askQuestion(question);

      setMessages((prev) => [
        ...prev,
        {
          question: response.question,
          answer: response.answer,
          sources: response.sources,
        },
      ]);
    } catch (error) {
      alert("Unable to get AI response.");
    }
  };

  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold text-white mb-8">
        AI Chat
      </h1>

      <ChatWindow
        messages={messages}
      />

      <ChatInput
        onSend={handleQuestion}
      />

    </DashboardLayout>
  );
}