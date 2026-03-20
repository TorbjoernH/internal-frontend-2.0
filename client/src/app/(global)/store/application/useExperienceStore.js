import { saveExperience} from "@/lib/api/application";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { uuidv7 } from "uuidv7";

export const useExperienceStore = create(
    persist(
        (set, get) => ({
            experiences: [
                {
                    id: "019d0b64-3d2b-7e42-95b0-b09ae9ce84af",
                    experienceTitle: "",
                    experienceCompany: "",
                    experienceStartDate: "",
                    experienceEndDate: "",
                    expeirenceTasks: "DET HER ER OVERFLØDIGT",
                    description: "",
                },
            ],
            isInitialized: false,
            unsaved: false,

            initialize: (inputExperiences) => {
                if (get().isInitialized) return;

                set({
                    experiences: inputExperiences,
                    isInitialized: true,
                });
            },

            addExperience: () => {
                const uuid = uuidv7();

                set((state) => ({
                    experiences: [
                        ...state.experiences,
                        {
                            id: uuid,
                            experienceTitle: "",
                            experienceCompany: "",
                            experienceStartDate: "",
                            experienceEndDate: "",
                            expeirenceTasks: "DET HER ER OVERFLØDIGT",
                            description: "",
                        },
                    ],
                    unsaved: true,
                }));
            },

            removeExperience: (index) => {
                set((state) => ({
                    experiences: state.experiences.filter((_, i) => i !== index),
                    unsaved: true,
                }));
            },

            updateExperience: (index, field, value) => {
                set((state) => {
                    const updated = state.experiences.map((exp, i) =>
                        i === index ? { ...exp, [field]: value } : exp
                    );

                    return {
                        experiences: updated,
                        unsaved: true,
                    };
                });
            },

            saveExperience: async (studentId) => {
                const request = {
                    experiences: get().experiences,
                };

                console.log(request);

                await saveExperience(studentId, request);

                set({
                    unsaved: false,
                });
            },
        }),
        {
            name: "experience",
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);