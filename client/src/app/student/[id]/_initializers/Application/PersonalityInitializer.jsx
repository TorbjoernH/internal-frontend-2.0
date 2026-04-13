"use client";

import { useEffect } from "react";
import { fetchPersonality } from "@/lib/api/application";
import { usePersonalityStore } from "@/app/(global)/store/application/usePersonalityStore";

export default function PersonalityInitializer({ children, studentId }) {
    const initialize = usePersonalityStore(state => state.initialize);
        
    useEffect(() => {
        async function loadInfo() {
            if (studentId) {
                const personality = await fetchPersonality(studentId);
                initialize(personality);
            }
        }
        loadInfo();
    }, [studentId])
    
    return children;
}