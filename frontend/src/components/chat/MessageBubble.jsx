export default function MessageBubble({
  type,
  message,
}) {
  return (
    <div
      className={`rounded-2xl p-5 max-w-3xl ${
        type === "user"
          ? "bg-indigo-600 ml-auto"
          : "bg-slate-800"
      }`}
    >
      <p className="text-white whitespace-pre-wrap">
        {message}
      </p>
    </div>
  );
}