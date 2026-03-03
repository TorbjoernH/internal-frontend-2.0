import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useStudentStore = create(
    persist(
        (set, get) => ({
            studentNumber: null,
            studentId: null,
            studentName: "",
            isInitialized: false,
            
            initialize: (student) => {
                if (get().isInitialized) { return; }

                set({
                    studentNumber: student.studentNumber,
                    studentId: student.id,
                    studentName: student.firstName,
                    isInitialized: true
                })
            },
            
        }),
        {
            name: "student",
            storage: createJSONStorage(() => sessionStorage)
        }
    )
)