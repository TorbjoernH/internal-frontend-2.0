"use client"

import InputField from "@/app/(global)/components/InputField";

const DocumentUpload = ({ files, onAdd, title, inputId, accept, multiple }) => {
const handleChange = (_, newFiles) => {
    onAdd(Array.isArray(newFiles) ? newFiles : [newFiles]);
};

return (
    <InputField
        type="file"
        id={inputId}
        title={title}
        multiple={multiple}
        value={files}
        onChange={handleChange}
        accept={accept}
    />
);
};

export default DocumentUpload;