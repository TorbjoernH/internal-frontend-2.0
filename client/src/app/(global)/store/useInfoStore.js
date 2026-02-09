import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useInfoStore = create(
    persist(
        (set, get) => ({
            information: {
                firstName: "",
                lastName: "",
                birthday: "",
                gender: "",
                address: "",
                city: "",
                zip: 0,
                homeAddress: "",
                homeCity: "",
                homeZip: 0,
                educationId: "",
                semester: 0,
                hasCar: false,
                transportRange: 0,
                notes: ""
            },
            isInitialized: false,
            unsaved: false,
            
            initialize: () => {
                
                if (get().isInitialized) return;
                
                set({
                    isInitialized: true
                })
            },
            
            updateInfo: (input) => {
                
                set({
                    information: input,
                    unsaved: true
                });
            },

            saveInfo: () => {
                console.log("Gemt", get().information);
                set({
                    unsaved: false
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