import Application from "@/app/student/[id]/(pages)/application/page";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useApplicationStore = create(
    persist(
        (set, get) => ({
            application: {
                motivatedApplication: "",
                status: "",
                linkedInUrl: ""
            },
            experiences: [],
            education: {
                educationName: "",
                educationOther: "",
                educationInstitutionName: "",
                educationLevel: "",
                educationStart: "",
                educationEnd: "",
                semester: ""
            },
            personality: {
                workplaceOffer: "",
                preferredWorkMethod: "",
                other: ""
            },
            isInitialized: false,
            unsaved: false,
            
            initialize: () => {        
                if (get().isInitialized) return;
                
                console.log("ALIFNLAIFNALWIFN")

                set({
                    isInitialized: true
                })
            },

            updateApplication: (field, value, category) => {
                console.log(field, value, category);
                set (state => ({
                    [category]: {
                        ...state[category],
                        [field]: value
                    },
                    unsaved: true
                }))
            },

            updateExperience: (input) => {

            },

            
            saveApplication: () => {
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