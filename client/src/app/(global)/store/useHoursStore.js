import { create } from "zustand";
import { persist, createJSONStorage} from "zustand/middleware";
import { buildHoursIndex } from "@/app/student/[id]/(pages)/hours/BuildHoursIndex";

export const useHoursStore = create(
    persist(
        (set, get) => ({
            userId: null,
            hoursIndex: {},
            isInitialized: false,

            initialize: (userId, hours) => {
                if (get().isInitialized) return;
                
                const index = buildHoursIndex(hours);

                set(state => ({
                    userId,
                    hoursIndex: {
                        ...state.hoursIndex,
                        [userId]: index,
                    },
                    isInitialized: true,
                }));
            },

            
        }),
        {
            name: `hours`,
            storage: createJSONStorage(() => sessionStorage),

        }
    )
)