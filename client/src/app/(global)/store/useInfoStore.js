import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useInfoStore = create(
    persist(
        (set, get) => ({
            userId: null,
            information: {},
            isInitialized: false,
            unsaved: false,

            initialize: (userId, input) => {
                if (!get.isInitialized) return;

                set({
                    userId: userId,
                    information: input,
                    isInitialized: true
                })

                
            },
            
            updateInfo: (input) => {
                
                set((state) => {
                    state.information = input;
                })

            },

            setunsaved: ((value) => {set({unsaved: value})}),

        }),
        {
            name: "information",
            storage: createJSONStorage(() => sessionStorage)
        }
    )
)