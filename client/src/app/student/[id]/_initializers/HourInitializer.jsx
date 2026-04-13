"use client";

import { useEffect } from "react";
import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import { fetchWorkdays } from "@/lib/api/hours";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";


// Helper component for initializing the zustand store for the student
export default function HoursInitializer({ children}) {
  const initialize = useHoursStore(
    state => state.initialize
  );
  const studentId = useStudentStore(state => state.studentId);

  useEffect(() => {
    async function loadWorkDays() {
      if (studentId) {
        const workDays = await fetchWorkdays(studentId);
        initialize(workDays);
      }
    }
    loadWorkDays();
  }, [studentId]);

  return children;
}