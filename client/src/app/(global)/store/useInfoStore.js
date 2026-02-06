import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useInfoStore = create(
    persist(
        (set, get) => ({
            information: {},
            isInitialized: false,
            unsaved: false,

            initialize: (input) => {

                if (get().isInitialized) return;

                set({
                    information: input,
                    isInitialized: true
                })
            },
            
            updateInfo: (input) => {
                
                set({
                    information: input,
                    unsaved: true
                });
            },

            setunsaved: ((value) => {set({unsaved: value})}),

        }),
        {
            name: "information",
            storage: createJSONStorage(() => sessionStorage)
        }
    )
)