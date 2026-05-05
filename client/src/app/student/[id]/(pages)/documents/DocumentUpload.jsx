"use client"

import InputField from "@/app/(global)/components/InputField";

const DocumentUpload = ({ files, onAdd, title, inputId }) => {
  const handleChange = (_, newFiles) => {
    onAdd(Array.isArray(newFiles) ? newFiles : [newFiles]);
  };

  return (
    <InputField
      type="file"
      id={inputId}
      title={title}
      multiple={true}
      value={files}
      onChange={handleChange}
    />
  );
};

export default DocumentUpload;