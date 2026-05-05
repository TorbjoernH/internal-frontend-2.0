"use client"

import { useState } from "react";

export const useDocuments = (onChange, multiple = true) => {
const [files, setFiles] = useState([]);

const addFiles = (newFiles) => {
    const updated = multiple
        ? [...files, ...newFiles]
        : newFiles.slice(0, 1);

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