import { X, Download, FileText } from "lucide-react";

export default function DocumentViewer({
  isOpen,
  document,
  onClose,
  onDownload,
}) {
  if (!isOpen || !document) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

      <div className="w-full max-w-5xl h-[85vh] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">

        {/* Header */}

        <div className="flex items-center justify-between px-8 py-5 border-b border-slate-800">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center">

              <FileText className="text-white" size={28} />

            </div>

            <div>

              <h2 className="text-2xl font-bold text-white">
                {document.file_name}
              </h2>

              <p className="text-gray-400 mt-1">
                {document.file_type}
              </p>

            </div>

          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() => onDownload(document)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700 transition text-white"
            >
              <Download size={18} />
              Download
            </button>

            <button
              onClick={onClose}
              className="w-12 h-12 rounded-xl bg-red-600 hover:bg-red-700 transition flex items-center justify-center"
            >
              <X className="text-white" />
            </button>

          </div>

        </div>

        {/* Preview */}

        <div className="flex-1 overflow-auto bg-slate-950 p-8">

          {/* PDF */}

          {document.file_type?.toLowerCase() === "pdf" && document.file_url ? (
            <iframe
              src={document.file_url}
              title="PDF Preview"
              className="w-full h-full rounded-2xl border border-slate-700"
            />
          ) : (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 min-h-full">

              <h3 className="text-xl font-semibold text-white mb-6">
                Document Preview
              </h3>

              <pre className="text-gray-300 whitespace-pre-wrap leading-8">
                {document.content ||
                  "Preview is not available for this document."}
              </pre>

            </div>
          )}

        </div>

        {/* Footer */}

        <div className="px-8 py-4 border-t border-slate-800 text-sm text-gray-400 flex justify-between">

          <span>
            Uploaded:
            {" "}
            {document.uploaded_at
              ? new Date(document.uploaded_at).toLocaleString()
              : "-"}
          </span>

          <span>
            Size:
            {" "}
            {document.file_size || "-"}
          </span>

        </div>

      </div>

    </div>
  );
}