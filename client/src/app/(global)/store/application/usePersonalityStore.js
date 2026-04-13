import { savePersonality } from "@/lib/api/application";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const usePersonalityStore = create(
    persist(
        (set, get) => ({
            personality: {
                workPlaceOffer: "",
                workPreference: "",
                additionalInfo: ""
            },
            unsaved: false,
            isInitialized: false,

            initialize: (inputPersonality) => {
                if (get().isInitialized) return;

                set ({
                    personality: inputPersonality,
                    isInitialized: true
                })
            },

            updatePersonality: (field, value) => {
                set (state => ({
                    personality: {
                        ...state.personality,
                        [field]: value
                    },
                    unsaved: true
                }))
            },

            savePersonality: async (studentId) => {
                await savePersonality(studentId, get().personality);

                set({
                    unsaved: false
                })
            }
        }),
        {
            name: "personality",
            storage: createJSONStorage(() => sessionStorage)
        }
    )
);