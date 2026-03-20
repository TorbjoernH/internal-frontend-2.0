"use client";

import { useEffect } from "react";
import { useApplicationStore } from "@/app/(global)/store/application/useApplicationStore";

export default function ApplicationInitializer({ children }) {
    const initialize = useApplicationStore(state => state.initialize);
    const isInitialized = useApplicationStore(state => state.isInitialized);

    useEffect(() => {
        if (!isInitialized) {
            initialize();
        }

    }, [isInitialized, initialize])

    return children;
}