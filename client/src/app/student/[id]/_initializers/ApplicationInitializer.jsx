"use client";

import { useEffect } from "react";
import { useApplicationStore } from "@/app/(global)/store/useApplicationStore";

export default function ApplicationInitializer({ children }) {
    const initialize = useApplicationStore(state => state.initialize);
    const isInitialized = useApplicationStore(state => state.isInitialized);

    useEffect(() => {
        if (!isInitialized) {
            initialize();
            console.log("Creating app store")
        }

    }, [isInitialized, initialize])

    return children;
}