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
                linkedInUrl: ""
            },
            // experiences: [{
            //         id: "019d0b64-3d2b-7e42-95b0-b09ae9ce84af",
            //         experienceTitle: "",
            //         experienceCompany: "",
            //         experienceStartDate: "",
            //         experienceEndDate: "",
            //         expeirenceTasks: "DET HER ER OVERFLØDIGT",
            //         description: "",
            //     },
            // ],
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
                    experiences: inputApplication,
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

            // addExperience: () => {
            //     let uuid = uuidv7();
            //     set(state => ({
            //         experiences: [
            //             ...state.experiences,
            //             {
            //                 id: uuid,
            //                 experienceTitle: "",
            //                 experienceCompany: "",
            //                 experienceStartDate: "",
            //                 experienceEndDate: "",
            //                 expeirenceTasks: "DET HER ER OVERFLØDIGT",
            //                 description: "",
            //             },
            //         ],
            //         unsaved: true,
            //     }));
            // },

            // removeExperience: (index) => {
            //     set(state => ({
            //         experiences: state.experiences.filter((_, i) => i !== index),
            //         unsaved: true,
            //     }));
            // },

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

            
            saveApplication: async (studentId, section) => {
                switch (section) {
                    case "general":
                        await saveApplication(studentId, get().application);
                        break;
                    // case "experience":
                    //     const request = {
                    //         experiences: get().experiences
                    //     }
                    //     console.log(request);
                    //     await saveExperience(studentId, request);
                    //     break;
                    case "education":
                        const TEMP = [get().education]; // CHANGE THIS AFTER UPDATING EDUCATION TO BE A LIST
                        await saveEducation(studentId, TEMP);
                        break;
                    case "personality":
                        await savePersonality(studentId, get().personality);
                        break;
                    default:
                        console.log("Et eller andet gik galt");
                        break;
                }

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
