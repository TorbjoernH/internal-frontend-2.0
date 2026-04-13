"use client";

import { useEffect } from "react";
import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import { SampleStudents } from "@/app/(global)/store/SampleStudents";
import { fetchWorkdays } from "@/lib/api/hours";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";


// Helper component for initializing the zustand store for the student
export default function HoursInitializer({ children}) {
  //const student = SampleStudents.find(s => s.id === userId);
  const initialize = useHoursStore(
    state => state.initialize
  );
  const studentId = useStudentStore(state => state.studentId);

  useEffect(() => {
    async function loadWorkDays() {
      if (studentId) {
        const workDays = await fetchWorkdays(studentId);
        console.log(workDays);
        initialize(workDays);
      }
      else {
        console.log("pls ikke duk op", studentId);
      }
    }
    loadWorkDays();
  }, [studentId]);

  return children;
}