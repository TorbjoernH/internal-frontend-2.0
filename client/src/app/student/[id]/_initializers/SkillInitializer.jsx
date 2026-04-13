"use client"

import { useEffect } from "react";
import { useSkillStore } from "@/app/(global)/store/useSkillStore";
import { getSkills } from "@/lib/api/skills";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";

export default function SkillInitializer ({children}) {
    const isInitialized = useSkillStore(state => state.isInitialized)
    const initialize = useSkillStore(state => state.initialize)
    const studentId = useStudentStore(state => state.studentId);

    // TODO fetch from backend here
    const savedSkills = []

    useEffect(() => {
        async function loadSkills() {
            if (studentId) {
                const skills = await getSkills(studentId);
                initialize(skills);
            } else {
                console.log("Studentid not found", studentId)
            }
        }
        loadSkills();
    }, [studentId]);

    return children;
}