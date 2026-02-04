"use client";

import { useEffect } from "react";
import { useHoursStore } from "@/app/(global)/store/useHoursStore";
import { SampleStudents } from "@/app/(global)/store/SampleStudents";
import { BuildMonthIndex } from "./BuildMonthIndex";

// Helper component for initializing the zustand store for the student
export default function HoursWrapper({ children, userId }) {
  const id = Number(userId);
  const student = SampleStudents.find(s => s.id === id);
  const initialize = useHoursStore(
    state => state.initialize
  );

  useEffect(() => {
    if (!student) return;
    initialize(student.id, student.workHours, student.months);
    console.log("Creating store")
  }, [student?.id]);

  return children;
}