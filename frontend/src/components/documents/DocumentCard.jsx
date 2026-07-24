import {
  FileText,
  Trash2,
  Eye,
} from "lucide-react";

export default function DocumentCard({
  document,
  onDelete,
  onView,
}) {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 shadow-lg hover:scale-105 transition">

      <FileText
        className="text-indigo-500"
        size={45}
      />

      <h2 className="text-xl text-white mt-5 font-semibold">

        {document.file_name}

      </h2>

      <p className="text-gray-400 mt-2">

        {document.file_type}

      </p>

      <div className="flex gap-3 mt-6">

        <button
          onClick={() => onView(document)}
          className="flex-1 bg-indigo-600 py-3 rounded-xl text-white flex justify-center gap-2"
        >
          <Eye size={18} />
          View
        </button>

        <button
          onClick={() => onDelete(document.id)}
          className="bg-red-600 px-4 rounded-xl text-white"
        >
          <Trash2 />
        </button>

      </div>

    </div>
  );
}