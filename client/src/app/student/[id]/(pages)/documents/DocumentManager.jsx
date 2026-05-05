"use client"

import DocumentUpload from "./DocumentUpload";
import DocumentList from "./DocumentList";
import { useDocuments } from "./useDocuments";

const DocumentManager = ({ title, inputId, onChange }) => {
const {
    files,
    addFiles,
    removeFile
} = useDocuments(onChange);

return (
  <div className="flex flex-col gap-4">
        <DocumentUpload
            files={files}
            onAdd={addFiles}
            title={title}
            inputId={inputId}
        />

        <DocumentList
            files={files}
            onRemove={removeFile}
        />
  </div>
);
};

export default DocumentManager;