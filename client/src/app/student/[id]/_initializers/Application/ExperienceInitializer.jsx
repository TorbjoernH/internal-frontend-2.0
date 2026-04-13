"use client";

import { useEffect } from "react";
import { useExperienceStore } from "@/app/(global)/store/application/useExperienceStore";
import { fetchApplication, fetchExperience } from "@/lib/api/application";

export default function ExperienceInitializer({ children, studentId }) {
    const initialize = useExperienceStore(state => state.initialize);
        
    useEffect(() => {
        async function loadInfo() {
            if (studentId) {
                const experiences = await fetchExperience(studentId);
                initialize(experiences);
            }
        }
        loadInfo();
    }, [studentId])
    
    return children;
}
