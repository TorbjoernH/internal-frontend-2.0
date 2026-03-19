import { saveInformation } from "@/lib/api/information";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useInfoStore = create(
    persist(
        (set, get) => ({
            information: {
                generalInfo: {
                    firstName: "",
                    lastName: "",
                    email: "",
                    birthday: "",
                    gender: null,
                    phoneNumber: "",
                    note: ""
                },
                address: {
                    street: "",
                    city: "",
                    zip: 0,
                    homeCity: "",
                    homeCityAddress: "",
                    homeCityZip: 0
                },
                transport: {
                    hasCar: false,
                    transportRange: 0,
                },
                education: {
                    id: null,
                    nameOfEducation: "",
                    semester: 0,
                    currentEducation: null
                }
            },
            isInitialized: false,
            unsaved: false,
            
            initialize: (inputInfo) => {
                if (get().isInitialized) return;

                set({
                    information: inputInfo,
                    isInitialized: true
                })
            },
            
            updateInfo: (section, key, value) => {
                
                set((state) => ({
                    information: {
                        ...state.information,
                        [section]: {
                            ...state.information[section],
                            [key]: value
                        }
                    },
                    unsaved: true
                }));
            },
            
            saveInfo: async (studentId) => {
                console.log("Gemt", get().information);
                await saveInformation(studentId, get().information)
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