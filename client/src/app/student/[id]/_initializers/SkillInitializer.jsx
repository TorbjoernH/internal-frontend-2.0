"use client"

import { useEffect } from "react";
import { useSkillStore } from "@/app/(global)/store/useSkillStore";

export default function SkillInitializer ({children}) {
    const isInitialized = useSkillStore(state => state.isInitialized)
    const initialize = useSkillStore(state => state.initialize)

    // TODO fetch from backend here
    const savedSkills = []

    useEffect(() => {
        initialize(savedSkills);
    }, [isInitialized, initialize]);

    return children;
}