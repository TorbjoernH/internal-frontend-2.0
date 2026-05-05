"use client"

import { useState } from "react";

export const useDocuments = (onChange) => {
const [files, setFiles] = useState([]);

const addFiles = (newFiles) => {
    const updated = [...files, ...newFiles];
    setFiles(updated);
    onChange?.(updated);
};

const removeFile = (indexToRemove) => {
    const updated = files.filter((_, i) => i !== indexToRemove);
    setFiles(updated);
    onChange?.(updated);
};

return {
    files,
    addFiles,
    removeFile
};
};