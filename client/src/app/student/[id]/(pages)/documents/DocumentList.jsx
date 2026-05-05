"use client"

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

const DocumentList = ({ files, onRemove }) => {
const [fileUrls, setFileUrls] = useState([]);

useEffect(() => {
    const urls = files.map(file => URL.createObjectURL(file));
    setFileUrls(urls);

    return () => {
        urls.forEach(url => URL.revokeObjectURL(url));
    };
}, [files]);

return (
<ul className="mt-2 text-sm space-y-1">
    {files.map((file, index) => (
        <li key={index} className="flex justify-between items-center">

            <a
                href={fileUrls[index]}
                download={file.name}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
            >
                {file.name}
            </a>

            <button onClick={() => onRemove(index)}>
                <FontAwesomeIcon icon={faTrash}/>
            </button>

        </li>
    ))}
</ul>
);
};

export default DocumentList; 