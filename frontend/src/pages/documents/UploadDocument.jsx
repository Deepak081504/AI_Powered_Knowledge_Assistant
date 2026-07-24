import { useState } from "react";
import { Upload, FileText, CheckCircle } from "lucide-react";
import api from "../../services/api";

export default function UploadDocuments() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      await api.post("/documents/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Document uploaded successfully.");
      setFile(null);
    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-10">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-2">
          Upload Documents
        </h1>

        <p className="text-gray-400 mb-8">
          Upload PDF, DOCX or TXT files for AI analysis.
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

          <div className="border-2 border-dashed border-indigo-500 rounded-2xl p-12 text-center">

            <Upload
              className="mx-auto text-indigo-500 mb-5"
              size={60}
            />

            <h2 className="text-white text-2xl font-semibold">
              Select a Document
            </h2>

            <p className="text-gray-400 mt-2 mb-6">
              Supported formats: PDF, DOCX, TXT
            </p>

            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileChange}
              className="block mx-auto text-white"
            />

            {file && (
              <div className="mt-8 bg-slate-800 rounded-xl p-4 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <FileText className="text-indigo-400" />

                  <div>

                    <p className="text-white font-medium">
                      {file.name}
                    </p>

                    <p className="text-gray-400 text-sm">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>

                  </div>

                </div>

                <CheckCircle className="text-green-500" />

              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={loading}
              className="mt-8 w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:scale-[1.02] transition"
            >
              {loading ? "Uploading..." : "Upload Document"}
            </button>

            {message && (
              <p className="text-green-400 mt-6">
                {message}
              </p>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}