import MessageBubble from "./MessageBubble";
import SourceReference from "./SourceReference";

export default function ChatWindow({
  messages,
}) {
  return (
    <div className="bg-slate-900 rounded-3xl p-8 h-[600px] overflow-y-auto space-y-6">

      {messages.map((msg, index) => (

        <div key={index}>

          <MessageBubble
            type="user"
            message={msg.question}
          />

          <div className="h-4" />

          <MessageBubble
            type="ai"
            message={msg.answer}
          />

          <SourceReference
            sources={msg.sources}
          />

        </div>

      ))}

    </div>
  );
}