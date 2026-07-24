export default function SourceReference({
  sources,
}) {
  return (
    <div className="mt-4">

      <h3 className="text-sm text-gray-400 mb-2">
        Sources
      </h3>

      <div className="flex flex-wrap gap-3">

        {sources.map((source, index) => (
          <span
            key={index}
            className="bg-indigo-600 px-4 py-2 rounded-full text-sm text-white"
          >
            {source}
          </span>
        ))}

      </div>

    </div>
  );
}