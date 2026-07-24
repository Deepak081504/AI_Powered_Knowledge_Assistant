import {
  Eye,
  Download,
  Trash2,
  FileText,
} from "lucide-react";

export default function DocumentTable({
  documents = [],
  onView,
  onDownload,
  onDelete,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">

      <table className="w-full">

        <thead className="bg-slate-800">

          <tr>

            <th className="text-left px-6 py-4 text-gray-300 font-semibold">
              Document
            </th>

            <th className="text-left px-6 py-4 text-gray-300 font-semibold">
              Type
            </th>

            <th className="text-left px-6 py-4 text-gray-300 font-semibold">
              Size
            </th>

            <th className="text-left px-6 py-4 text-gray-300 font-semibold">
              Uploaded
            </th>

            <th className="text-center px-6 py-4 text-gray-300 font-semibold">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {documents.length === 0 ? (

            <tr>

              <td
                colSpan={5}
                className="py-12 text-center text-gray-500"
              >
                No documents found.
              </td>

            </tr>

          ) : (

            documents.map((doc) => (

              <tr
                key={doc.id}
                className="border-t border-slate-800 hover:bg-slate-800 transition"
              >

                <td className="px-6 py-5">

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center">

                      <FileText
                        size={22}
                        className="text-white"
                      />

                    </div>

                    <div>

                      <h3 className="text-white font-medium">
                        {doc.file_name}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        #{doc.id}
                      </p>

                    </div>

                  </div>

                </td>

                <td className="px-6 py-5 text-gray-300">
                  {doc.file_type}
                </td>

                <td className="px-6 py-5 text-gray-300">
                  {doc.file_size || "-"}
                </td>

                <td className="px-6 py-5 text-gray-300">
                  {doc.uploaded_at
                    ? new Date(
                        doc.uploaded_at
                      ).toLocaleDateString()
                    : "-"}
                </td>

                <td className="px-6 py-5">

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() => onView(doc)}
                      className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition"
                    >
                      <Eye
                        size={18}
                        className="text-white"
                      />
                    </button>

                    <button
                      onClick={() => onDownload(doc)}
                      className="w-10 h-10 rounded-xl bg-green-600 hover:bg-green-700 flex items-center justify-center transition"
                    >
                      <Download
                        size={18}
                        className="text-white"
                      />
                    </button>

                    <button
                      onClick={() => onDelete(doc)}
                      className="w-10 h-10 rounded-xl bg-red-600 hover:bg-red-700 flex items-center justify-center transition"
                    >
                      <Trash2
                        size={18}
                        className="text-white"
                      />
                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}