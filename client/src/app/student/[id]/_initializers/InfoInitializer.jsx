"use client";

import { useEffect } from "react";
import { useInfoStore } from "@/app/(global)/store/useInfoStore";
import { fetchInformation } from "@/lib/api/information";

export default function InfoInitializer({ children, studentId }) {
    const initialize = useInfoStore(state => state.initialize);
    const isInitialized = useInfoStore(state => state.isInitialized);

    useEffect(() => {
        async function loadInfo() {
            if (studentId) {
                const information = await fetchInformation(studentId);
                initialize(information);
            }
        }
        loadInfo();
    }, [studentId]);

    return children;
}