"use client"

import DocumentUpload from "./DocumentUpload";
import DocumentList from "./DocumentList";
import { useDocuments } from "./useDocuments";

const DocumentManager = ({ title, inputId, accept, multiple = true, onChange }) => {
const {
    files,
    addFiles,
    removeFile
    } = useDocuments(onChange, multiple);

return (
  <div className="flex flex-col gap-4">
        <DocumentUpload
            files={files}
            onAdd={addFiles}
            title={title}
            inputId={inputId}
            accept={accept}
            multiple={multiple}
        />

        <DocumentList
            files={files}
            onRemove={removeFile}
        />
  </div>
);
};

export default DocumentManager;