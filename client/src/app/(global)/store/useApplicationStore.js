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
            experiences: [{
                    title: "",
                    companyName: "",
                    dateStart: "",
                    dateEnd: "",
                    description: "",
                },
            ],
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

            addExperience: () => {
                set(state => ({
                    experiences: [
                        ...state.experiences,
                        {
                            title: "",
                            companyName: "",
                            dateStart: "",
                            dateEnd: "",
                            description: "",
                        },
                    ],
                    unsaved: true,
                }));
            },

            removeExperience: (index) => {
                set(state => ({
                    experiences: state.experiences.filter((_, i) => i !== index),
                    unsaved: true,
                }));
            },

            updateExperience: (index, field, value) => {
                set(state => {
                    const updated = state.experiences.map((exp, i) =>
                        i === index ? {...exp, [field]: value} : exp
                    );

                    return {
                        experiences: updated,
                        unsaved: true,
                    }
                })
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