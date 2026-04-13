import Application from "@/app/student/[id]/(pages)/application/page";
import { saveApplication, saveEducation, saveExperience, savePersonality } from "@/lib/api/application";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { uuidv7 } from "uuidv7";

export const useApplicationStore = create(
    persist(
        (set, get) => ({
            
            application: {
                motivatedApplication: "",
                status: "",
                linkedInLink: ""
            },
            isInitialized: false,
            unsaved: false,
            
            initialize: (inputApplication) => {        
                if (get().isInitialized) return;

                set({
                    application: inputApplication,
                    isInitialized: true
                })
            },

            updateApplication: (field, value, category) => {
                set (state => ({
                    [category]: {
                        ...state[category],
                        [field]: value
                    },
                    unsaved: true
                }))
            },

            
            saveApplication: async (studentId) => {
                const temp = get().application;
    
                await saveApplication(studentId, temp);

                set ({
                    unsaved: false
                })
            }
        }),
        {
            name: "application",
            storage: createJSONStorage(() => sessionStorage)
        }
    )
)
