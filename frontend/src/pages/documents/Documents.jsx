import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import UploadBox from "../../components/documents/UploadBox";
import DocumentCard from "../../components/documents/DocumentCard";

import {
  getDocuments,
  uploadDocument,
  deleteDocument,
} from "../../services/documentService";

export default function Documents() {
  const [documents, setDocuments] = useState([]);

  const loadDocuments = async () => {
    try {
      const data = await getDocuments();
      setDocuments(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleUpload = async (file) => {
    await uploadDocument(file);
    loadDocuments();
  };

  const handleDelete = async (id) => {
    await deleteDocument(id);
    loadDocuments();
  };

  return (
    <DashboardLayout>

      <h1 className="text-4xl text-white font-bold mb-8">
        Documents
      </h1>

      <UploadBox onUpload={handleUpload} />

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">

        {documents.map((doc) => (
          <DocumentCard
            key={doc.id}
            document={doc}
            onDelete={handleDelete}
            onView={(doc) => console.log(doc)}
          />
        ))}

      </div>

    </DashboardLayout>
  );
}