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

            
            saveApplication: async (studentId) => {
                console.log("gemt", get().application);

                const temp = get().application;
                // delete temp.id; // TODO: REMOVE THIS AFTER ENDPOINT IN BACKEND IS UPDATED TO NOT RETURN ID
                // delete temp.status;
                await saveApplication(studentId, temp);
                // switch (section) {
                //     case "general":
                //         break;
                //     case "education":
                //         const TEMP = [get().education]; // CHANGE THIS AFTER UPDATING EDUCATION TO BE A LIST
                //         await saveEducation(studentId, TEMP);
                //         break;
                //     case "personality":
                //         await savePersonality(studentId, get().personality);
                //         break;
                //     default:
                //         console.log("Et eller andet gik galt");
                //         break;
                // }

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
