"use client";

import { useEffect } from "react";
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";
import { fetchApplication } from "@/lib/api/application";

export default function ApplicationInitializer({ children, studentId }) {
    const initialize = useApplicationStore(state => state.initialize);
        
    useEffect(() => {
        async function loadInfo() {
            if (studentId) {
                const application = await fetchApplication(studentId);
                initialize(application);
            }
        }
        loadInfo();
    }, [studentId])
    
    return children;
}
