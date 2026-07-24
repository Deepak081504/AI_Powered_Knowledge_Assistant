import { useEffect, useState } from "react";
import {
  FileText,
  Calendar,
  Eye,
  Download,
} from "lucide-react";
import api from "../../services/api";
import Loader from "../common/Loader";

export default function RecentDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await api.get("/documents");

      // Latest 5 Documents
      setDocuments(response.data.slice(0, 5));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleView = (doc) => {
    console.log("View:", doc);
  };

  const handleDownload = (doc) => {
    if (doc.file_url) {
      window.open(doc.file_url, "_blank");
    }
  };

  if (loading) {
    return (
      <Loader
        fullScreen={false}
        text="Loading Documents..."
      />
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Recent Documents
          </h2>

          <p className="text-gray-400 mt-1">
            Latest uploaded files
          </p>

        </div>

        <span className="text-indigo-400 font-medium">
          {documents.length} Files
        </span>

      </div>

      <div className="space-y-4">

        {documents.length === 0 ? (

          <div className="text-center py-10 text-gray-500">
            No Documents Found
          </div>

        ) : (

          documents.map((doc) => (

            <div
              key={doc.id}
              className="flex justify-between items-center bg-slate-800 hover:bg-slate-700 transition rounded-2xl p-5"
            >

              <div className="flex gap-4 items-center">

                <div className="w-14 h-14 rounded-xl bg-indigo-600 flex items-center justify-center">

                  <FileText className="text-white" />

                </div>

                <div>

                  <h3 className="text-white font-semibold">
                    {doc.file_name}
                  </h3>

                  <div className="flex gap-4 mt-2">

                    <span className="text-gray-400 text-sm">
                      {doc.file_type}
                    </span>

                    <span className="flex items-center gap-1 text-gray-500 text-sm">

                      <Calendar size={14} />

                      {new Date(
                        doc.uploaded_at
                      ).toLocaleDateString()}

                    </span>

                  </div>

                </div>

              </div>

              <div className="flex gap-3">

                <button
                  onClick={() => handleView(doc)}
                  className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 flex items-center justify-center"
                >
                  <Eye
                    size={18}
                    className="text-white"
                  />
                </button>

                <button
                  onClick={() =>
                    handleDownload(doc)
                  }
                  className="w-10 h-10 rounded-xl bg-green-600 hover:bg-green-700 flex items-center justify-center"
                >
                  <Download
                    size={18}
                    className="text-white"
                  />
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}