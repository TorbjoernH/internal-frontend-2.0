"use client";

import { useEffect } from "react";
import { useInfoStore } from "@/app/(global)/store/useInfoStore";

export default function InfoInitializer({ children }) {
    const initialize = useInfoStore(state => state.initialize);
    const isInitialized = useInfoStore(state => state.isInitialized);

    useEffect(() => {
        if (!isInitialized) {
            initialize();
        }
    }, [isInitialized, initialize]);

    return children;
}