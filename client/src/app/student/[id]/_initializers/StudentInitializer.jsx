"use client";

import { useEffect } from "react";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";
import { fetchStudent } from "@/lib/api/student";

export default function StudentInitializer({ children, studentId}) {
    const initialize = useStudentStore(state => state.initialize);
    const isInitialized = useStudentStore(state => state.isInitialized);

    useEffect(() => {
        async function loadStudent() {

            if (!isInitialized && studentId) {
                const student = await fetchStudent(studentId);
                console.log(student);
                initialize(student);
            }
        }
        loadStudent();
    }, [isInitialized, initialize])

    return children;
}