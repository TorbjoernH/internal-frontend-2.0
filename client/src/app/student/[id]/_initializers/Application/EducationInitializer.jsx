"use client";

import { useEffect } from "react";
import { fetchEducation} from "@/lib/api/application";
import { useEducationStore } from "@/app/(global)/store/application/useEducationStore";

export default function EducationInitializer({ children, studentId }) {
    const initialize = useEducationStore(state => state.initialize);
        
    useEffect(() => {
        async function loadInfo() {
            if (studentId) {
                const educations = await fetchEducation(studentId);
                initialize(educations);
            }
        }
        loadInfo();
    }, [studentId])
    
    return children;
}
