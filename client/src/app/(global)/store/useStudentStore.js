import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { removeStudent } from "@/lib/api/student";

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

            removeStudent: async () => {
                const removeWindow = window.confirm("Er du helt sikker på du vil fjerne studenten?")
                if (removeWindow) {
                    await removeStudent(get().studentId);
                }
            }
            
        }),
        {
            name: "student",
            storage: createJSONStorage(() => sessionStorage)
        }
    )
)