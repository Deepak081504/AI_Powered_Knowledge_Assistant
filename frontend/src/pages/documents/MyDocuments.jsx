import { useEffect, useState } from "react";
import {
  FileText,
  Trash2,
  Eye,
  Download,
  Search,
} from "lucide-react";
import api from "../../services/api";

export default function MyDocuments() {
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await api.get("/documents");

      setDocuments(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteDocument = async (id) => {
    if (!window.confirm("Delete this document?")) return;

    try {
      await api.delete(`/documents/${id}`);

      fetchDocuments();
    } catch (err) {
      console.log(err);
    }
  };

  const filteredDocuments = documents.filter((doc) =>
    doc.file_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-white">
            My Documents
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your uploaded documents
          </p>

        </div>

      </div>

      {/* Search */}

      <div className="relative mb-8">

        <Search
          className="absolute left-4 top-4 text-gray-400"
          size={20}
        />

        <input
          type="text"
          placeholder="Search document..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 rounded-xl h-14 pl-12 pr-4 text-white outline-none"
        />

      </div>

      {/* Table */}

      <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden">

        <table className="w-full">

          <thead>

            <tr className="bg-slate-800">

              <th className="text-left p-5 text-gray-300">
                Document
              </th>

              <th className="text-left p-5 text-gray-300">
                Type
              </th>

              <th className="text-left p-5 text-gray-300">
                Uploaded
              </th>

              <th className="text-center p-5 text-gray-300">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredDocuments.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="text-center py-16 text-gray-500"
                >
                  No Documents Found
                </td>

              </tr>

            ) : (

              filteredDocuments.map((doc) => (

                <tr
                  key={doc.id}
                  className="border-t border-slate-800 hover:bg-slate-800 transition"
                >

                  <td className="p-5">

                    <div className="flex items-center gap-3">

                      <FileText className="text-indigo-500" />

                      <span className="text-white">
                        {doc.file_name}
                      </span>

                    </div>

                  </td>

                  <td className="p-5 text-gray-300">
                    {doc.file_type}
                  </td>

                  <td className="p-5 text-gray-400">
                    {new Date(
                      doc.uploaded_at
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-5">

                    <div className="flex justify-center gap-3">

                      <button
                        className="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center"
                      >
                        <Eye
                          size={18}
                          className="text-white"
                        />
                      </button>

                      <button
                        className="w-10 h-10 rounded-xl bg-green-600 hover:bg-green-700 flex items-center justify-center"
                      >
                        <Download
                          size={18}
                          className="text-white"
                        />
                      </button>

                      <button
                        onClick={() =>
                          deleteDocument(doc.id)
                        }
                        className="w-10 h-10 rounded-xl bg-red-600 hover:bg-red-700 flex items-center justify-center"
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

    </div>
  );
}