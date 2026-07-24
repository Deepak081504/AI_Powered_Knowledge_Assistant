import { Upload } from "lucide-react";
import { useRef } from "react";

export default function UploadBox({ onUpload }) {
  const inputRef = useRef();

  const handleChange = (e) => {
    if (e.target.files.length > 0) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <div
      onClick={() => inputRef.current.click()}
      className="border-2 border-dashed border-indigo-500 rounded-3xl p-12 text-center cursor-pointer hover:bg-slate-800 transition"
    >
      <Upload
        size={60}
        className="mx-auto text-indigo-500"
      />

      <h2 className="text-2xl text-white mt-5">
        Upload Document
      </h2>

      <p className="text-gray-400 mt-2">
        PDF, DOCX and TXT files
      </p>

      <input
        ref={inputRef}
        type="file"
        hidden
        accept=".pdf,.docx,.txt"
        onChange={handleChange}
      />
    </div>
  );
}   