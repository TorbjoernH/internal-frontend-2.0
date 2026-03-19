import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useStudentStore = create(
    persist(
        (set, get) => ({
            studentNumber: null,
            studentId: null,
            studentName: "",
            student: {},
            isInitialized: false,
            
            initialize: (inputStudent) => {
                if (get().isInitialized) { return; }

                set({
                    studentNumber: inputStudent.studentNumber,
                    studentId: inputStudent.id,
                    studentName: inputStudent.firstName,
                    student: inputStudent,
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