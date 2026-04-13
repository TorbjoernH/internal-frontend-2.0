import { saveEducation} from "@/lib/api/application";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { uuidv7 } from "uuidv7";

export const useEducationStore = create(
    persist(
        (set, get) => ({
            educations: [
                {
                    id: "019d0b64-3d2b-7e42-95b0-b09ae9ce84af",
                    nameOfEducation: "",
                    institution: "",
                    semester: "",
                    level: "",
                    startDate: "",
                    endDate: "",
                    otherInformation: "",
                    currentEducation: false,
                },
            ],
            isInitialized: false,
            unsaved: false,

            initialize: (inputEducation) => {
                if (get().isInitialized) return;
                
                set({
                    educations: inputEducation,
                    isInitialized: true,
                });
            },

            addEducation: () => {
                const uuid = uuidv7();

                set((state) => ({
                    educations: [
                        ...state.educations,
                        {
                            id: uuid,
                            nameOfEducation: "",
                            institution: "",
                            semester: "",
                            level: "",
                            startDate: "",
                            endDate: "",
                            otherInformation: "",
                            currentEducation: false,
                        },
                    ],
                    unsaved: true,
                }));
            },

            removeEducation: (index) => {
                set((state) => ({
                    educations: state.educations.filter((_, i) => i !== index),
                    unsaved: true,
                }));
            },

            updateEducation: (index, field, value) => {
                set((state) => {
                    const updated = state.educations.map((exp, i) =>
                        i === index ? { ...exp, [field]: value } : exp
                    );

                    return {
                        educations: updated,
                        unsaved: true,
                    };
                });
            },

            saveEducation: async (studentId) => {
                const request = {
                    educations: get().educations,
                };

                await saveEducation(studentId, request);

                set({
                    unsaved: false,
                });
            },
        }),
        {
            name: "education",
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);